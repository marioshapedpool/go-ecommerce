package services

import (
	"ecommerce/internal/models"
	"ecommerce/internal/repository"
	"ecommerce/internal/utils"
	"fmt"
	"math"
	"sort"
	"strings"
)

type FragranceService struct {
	Repo *repository.FragranceRepository
}

func NewFragranceService(repo *repository.FragranceRepository) *FragranceService {
	return &FragranceService{Repo: repo}
}

func (s *FragranceService) Create(input models.FragranceRequest) (*models.FragranceResponse, error) {
	exists := func(slug string) bool {
		return s.Repo.ExistsBySlug(slug)
	}

	var slug string

	if input.Slug == "" {
		slug = utils.GenerateUniqueSlug(input.Name+"-"+input.Brand, exists)
	} else {
		slug = input.Slug
	}

	product := models.FragranceProduct{
		Name:     input.Name,
		Brand:    input.Brand,
		Slug:     slug,
		Price:    input.Price,
		Stock:    input.Stock,
		Family:   input.Family,
		Rating:   input.Rating,
		Discount: input.Discount,
		Gender:   input.Gender,
		Photos:   input.Photos,
	}

	if err := s.Repo.Create(&product); err != nil {
		return nil, err
	}

	res := models.ToFragranceResponse(product)
	return &res, nil
}

func (s *FragranceService) GetAll() ([]models.FragranceResponse, error) {
	products, err := s.Repo.GetAll()
	if err != nil {
		return nil, err
	}
	var res []models.FragranceResponse
	for _, p := range products {
		res = append(res, models.ToFragranceResponse(p))
	}
	return res, nil
}

func (s *FragranceService) GetFull() ([]models.FragranceProduct, error) {
	products, err := s.Repo.GetAll()
	if err != nil {
		return nil, err
	}

	return products, nil
}

func (s *FragranceService) GetByID(id uint) (*models.FragranceResponse, error) {
	product, err := s.Repo.GetByID(id)
	if err != nil {
		return nil, err
	}
	res := models.ToFragranceResponse(*product)
	return &res, nil
}

func (s *FragranceService) GetBySlug(slug string) (*models.FragranceResponse, error) {
	product, err := s.Repo.GetBySlug(slug)
	if err != nil {
		return nil, err
	}
	res := models.ToFragranceResponse(*product)
	return &res, nil
}

func (s *FragranceService) Update(id uint, input models.FragranceUpdateRequest) (*models.FragranceResponse, error) {
	fmt.Printf("Input completo: %+v\n", input)
	fmt.Printf("Discount pointer: %p\n", input.Discount)
	if input.Discount != nil {
		fmt.Printf("Discount value: %f\n", *input.Discount)
	} else {
		fmt.Println("Discount es nil")
	}
	product, err := s.Repo.GetByID(id)
	if err != nil {
		return nil, err
	}

	if input.Name != nil {
		product.Name = *input.Name
	}
	if input.Brand != nil {
		product.Brand = *input.Brand
	}
	if input.Price != nil {
		product.Price = *input.Price
	}
	if input.Slug != nil {
		product.Slug = *input.Slug
	}
	if input.Discount != nil {
		fmt.Printf("Actualizando discount de %f a %f\n", product.Discount, *input.Discount)
		product.Discount = *input.Discount
	}
	if input.Gender != nil {
		product.Gender = *input.Gender
	}
	if input.Photos != nil {
		product.Photos = *input.Photos
	}

	if err := s.Repo.Update(product); err != nil {
		return nil, err
	}

	res := models.ToFragranceResponse(*product)
	return &res, nil
}

func (s *FragranceService) Delete(id uint) error {
	return s.Repo.Delete(id)
}

func (s *FragranceService) SearchFragrances(req *models.FragranceSearchRequest) (*models.FragranceSearchResponse, error) {
	req.SetDefaults()

	if req.MinPrice != nil && req.MaxPrice != nil && *req.MaxPrice < *req.MinPrice {
		return nil, fmt.Errorf("max_price debe ser mayor o igual que min_price")
	}

	products, total, err := s.Repo.SearchFragrances(req)
	if err != nil {
		return nil, err
	}

	fragrancesResponses := make([]models.FragranceResponse, len(products))
	for i, product := range products {
		fragrancesResponses[i] = models.FragranceResponse{
			ID:     product.ID,
			Name:   product.Name,
			Brand:  product.Brand,
			Slug:   product.Slug,
			Price:  product.Price,
			Family: product.Family,
			Rating: product.Rating,
			Gender: product.Gender,
			Stock:  product.Stock,
			Photos: product.Photos,
		}
	}

	totalPages := int(math.Ceil(float64(total) / float64(req.Limit)))

	return &models.FragranceSearchResponse{
		Data:       fragrancesResponses,
		Total:      total,
		Page:       req.Page,
		Limit:      req.Limit,
		TotalPages: totalPages,
	}, nil
}

func (s *FragranceService) GetAvailableFilters() (*models.FragranceFiltersResponse, error) {
	return s.Repo.GetAvailableFilters()
}

func (s *FragranceService) GetBrands() ([]string, error) {
	brands, err := s.Repo.GetBrands()
	if err != nil {
		return nil, err
	}

	var processedBrands []string
	brandSet := make(map[string]bool)

	for _, brand := range brands {
		cleanBrand := strings.TrimSpace(brand)
		if cleanBrand != "" && !brandSet[cleanBrand] {
			processedBrands = append(processedBrands, cleanBrand)
			brandSet[cleanBrand] = true
		}
	}

	sort.Slice(processedBrands, func(i, j int) bool {
		return strings.ToLower(processedBrands[i]) < strings.ToLower(processedBrands[j])
	})

	return processedBrands, nil
}

func (s *FragranceService) ToggleFavorite(userID, fragranceID uint) (string, error) {
	exists, err := s.Repo.FavoriteExists(userID, fragranceID)
	if err != nil {
		return "", err
	}

	if exists {
		err = s.Repo.RemoveFavorite(userID, fragranceID)
		if err != nil {
			return "", err
		}
		return "removed", nil
	} else {
		err = s.Repo.AddFavorite(userID, fragranceID)
		if err != nil {
			return "", err
		}
		return "added", nil
	}
}

func (s *FragranceService) FavoriteExists(userID, fragranceID uint) (bool, error) {
	exists, err := s.Repo.FavoriteExists(userID, fragranceID)
	if err != nil {
		return false, err
	}

	if !exists {
		return false, nil
	}

	return true, nil
}
