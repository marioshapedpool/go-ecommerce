package services

import (
	"ecommerce/internal/constants"
	"ecommerce/internal/models"
	"ecommerce/internal/repository"
	"ecommerce/internal/utils"
	"errors"
	"time"
)

type OrderService struct {
	OrderRepo     *repository.OrderRepository
	UserRepo      *repository.UserRepository
	FragranceRepo *repository.FragranceRepository
}

func NewOrderService(orderRepo *repository.OrderRepository, userRepo *repository.UserRepository, fragranceRepo *repository.FragranceRepository) *OrderService {
	return &OrderService{OrderRepo: orderRepo, UserRepo: userRepo, FragranceRepo: fragranceRepo}
}

func (s *OrderService) Create(input models.OrderInput) (*models.OrderOutput, error) {
	user, err := s.UserRepo.FindByEmail(input.Email)
	if err != nil {
		return nil, errors.New("usuario no registrado")
	}

	var items []models.OrderItems
	var validatedItems []models.OrderItemOutput
	var total float64

	for _, item := range input.Items {
		product, err := s.FragranceRepo.GetByID(item.ProductID)
		if err != nil {
			return nil, errors.New("producto solicitado no encontrado")
		}

		subtotal := float64(item.Quantity) * product.Price
		total += subtotal

		items = append(items, models.OrderItems{
			ProductID: product.ID,
			Name:      product.Name,
			Brand:     product.Brand,
			Quantity:  item.Quantity,
			Price:     product.Price,
			Subtotal:  subtotal,
			CreatedAt: time.Now(),
		})

		validatedItems = append(validatedItems, models.OrderItemOutput{
			ProductID: product.ID,
			Name:      product.Name,
			Brand:     product.Brand,
			Quantity:  item.Quantity,
			Price:     product.Price,
			Subtotal:  subtotal,
		})
	}

	order := models.Order{
		UserID: user.ID,
		ShippingAddress: models.ShippingAddress{
			Street:       input.ShippingAddress.Street,
			Number:       input.ShippingAddress.Number,
			Neighborhood: input.ShippingAddress.Neighborhood,
			City:         input.ShippingAddress.City,
			State:        input.ShippingAddress.State,
			PostalCode:   input.ShippingAddress.PostalCode,
			Country:      input.ShippingAddress.Country,
		},
		PaymentMethod: input.PaymentMethod,
		Email:         input.Email,
		PhoneNumber:   input.PhoneNumber,
		Status:        "pending",
		TotalAmount:   total,
		Items:         items,
		CreatedAt:     time.Now(),
	}

	if err := s.OrderRepo.Create(&order); err != nil {
		return nil, err
	}

	return &models.OrderOutput{
		ID:              order.ID,
		Email:           order.Email,
		PhoneNumber:     order.PhoneNumber,
		ShippingAddress: models.ShippingAddress(order.ShippingAddress),
		PaymentMethod:   order.PaymentMethod,
		TotalAmount:     order.TotalAmount,
		Status:          order.Status,
		CreatedAt:       order.CreatedAt,
		Items:           validatedItems,
	}, nil
}

func (s *OrderService) GetAll(userID uint, userRole string) ([]models.Order, error) {
	// Only admin and support can view all orders
	if userRole != constants.RoleAdmin && userRole != constants.RoleSupport {
		return nil, errors.New("access denied: insufficient permissions")
	}

	return s.OrderRepo.GetAll()
}

func (s *OrderService) GetByID(orderID uint, userID uint, userRole string) (*models.Order, error) {
	order, err := s.OrderRepo.GetByID(orderID)
	if err != nil {
		return nil, err
	}

	if utils.HasPermission(userRole, "orders:read_all") {
		return order, nil
	}

	if order.UserID != userID {
		return nil, errors.New("access denied: you only can read your own orders")
	}

	return order, nil
}

func (s *OrderService) GetByEmail(email string) ([]models.Order, error) {
	return s.OrderRepo.GetByEmail(email)
}

func (s *OrderService) Delete(orderID uint, userID uint, userRole string) error {
	if !utils.HasPermission(userRole, "orders:delete") {
		return errors.New("access denied: no tienes permiso para eliminar órdenes")
	}

	return s.OrderRepo.Delete(orderID)
}

func (s *OrderService) GetUserOrders(userID uint, requestingUserID uint, requestingUserRole string) ([]models.Order, error) {
	if requestingUserRole == constants.RoleAdmin || requestingUserRole == constants.RoleSupport {
		return s.OrderRepo.GetByUserID(userID)
	}

	if requestingUserID != userID {
		return nil, errors.New("access denied: you can only view your own orders")
	}

	return s.OrderRepo.GetByUserID(userID)
}

func (s *OrderService) Update(orderID uint, order *models.Order, userID uint, userRole string) error {
	// Only admin can update orders
	if userRole != constants.RoleAdmin {
		return errors.New("access denied: only admin can update orders")
	}

	return s.OrderRepo.Update(orderID, order)
}
