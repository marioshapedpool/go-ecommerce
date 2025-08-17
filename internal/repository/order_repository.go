package repository

import (
	"ecommerce/internal/models"

	"gorm.io/gorm"
)

type OrderRepository struct {
	DB *gorm.DB
}

func NewOrderRepository(db *gorm.DB) *OrderRepository {
	return &OrderRepository{DB: db}
}

func (r *OrderRepository) Create(order *models.Order) error {
	return r.DB.Create(order).Error
}

func (r *OrderRepository) GetAll() ([]models.Order, error) {
	var orders []models.Order
	err := r.DB.Preload("Items").Find(&orders).Error
	return orders, err
}

func (r *OrderRepository) GetByID(id uint) (*models.Order, error) {
	var order models.Order
	err := r.DB.Preload("Items").First(&order, id).Error
	if err != nil {
		return nil, err
	}
	return &order, nil
}

func (r *OrderRepository) GetByEmail(email string) ([]models.Order, error) {
	var orders []models.Order
	err := r.DB.Preload("Items").Where("email = ?", email).Find(&orders).Error
	return orders, err
}

func (r *OrderRepository) Delete(id uint) error {
	return r.DB.Delete(&models.Order{}, id).Error
}

func (r *OrderRepository) GetByUserID(id uint) ([]models.Order, error) {
	var orders []models.Order
	err := r.DB.Preload("Items").Where("user_id = ?", id).Find(&orders).Error
	return orders, err
}

func (r *OrderRepository) Update(orderID uint, updatedOrder *models.Order) error {
	var existing models.Order
	if err := r.DB.First(&existing, orderID).Error; err != nil {
		return err
	}

	return r.DB.Model(&existing).Updates(updatedOrder).Error
}
