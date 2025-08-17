package repository

import (
	"ecommerce/internal/models"
	"errors"
	"fmt"

	"gorm.io/gorm"
)

type FragranceRepository struct {
	DB *gorm.DB
}

func NewFragranceRepository(db *gorm.DB) *FragranceRepository {
	return &FragranceRepository{DB: db}
}

func (r *FragranceRepository) Create(f *models.FragranceProduct) error {
	return r.DB.Create(f).Error
}

func (r *FragranceRepository) GetAll() ([]models.FragranceProduct, error) {
	var list []models.FragranceProduct
	err := r.DB.Find(&list).Error
	return list, err
}

func (r *FragranceRepository) GetByID(id uint) (*models.FragranceProduct, error) {
	var f models.FragranceProduct
	err := r.DB.First(&f, id).Error
	if err != nil {
		return nil, err
	}
	return &f, nil
}

func (r *FragranceRepository) Update(f *models.FragranceProduct) error {
	return r.DB.Save(f).Error
}

func (r *FragranceRepository) Delete(id uint) error {
	return r.DB.Delete(&models.FragranceProduct{}, id).Error
}

func (r *FragranceRepository) GetBySlug(slug string) (*models.FragranceProduct, error) {
	var f models.FragranceProduct
	err := r.DB.Where("slug = ?", slug).First(&f).Error
	if err != nil {
		return nil, err
	}
	return &f, nil
}

func (r *FragranceRepository) ExistsBySlug(slug string) bool {
	var count int64
	r.DB.Model(&models.FragranceProduct{}).Where("slug = ?", slug).Count(&count)
	return count > 0
}

func (r *FragranceRepository) SearchFragrances(req *models.FragranceSearchRequest) ([]models.FragranceProduct, int64, error) {
	var fragrances []models.FragranceProduct
	var total int64

	query := r.DB.Model(&models.FragranceProduct{})

	query = r.applyFilters(query, req)

	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	query = r.applySortingAndPagination(query, req)

	if err := query.Find(&fragrances).Error; err != nil {
		return nil, 0, err
	}

	return fragrances, total, nil
}

func (r *FragranceRepository) applyFilters(query *gorm.DB, req *models.FragranceSearchRequest) *gorm.DB {
	if req.Search != "" {
		query = query.Where("name ILIKE ? OR brand ILIKE ?", "%"+req.Search+"%", "%"+req.Search+"%")
	}

	if req.Brand != "" {
		query = query.Where("LOWER(brand) = LOWER(?)", req.Brand)
	}

	if req.Family != "" {
		query = query.Where("LOWER(family) = LOWER(?)", req.Family)
	}

	if req.Gender != "" {
		query = query.Where("gender = ?", req.Gender)
	}

	if req.MinPrice != nil {
		query = query.Where("price >= ?", *req.MinPrice)
	}
	if req.MaxPrice != nil {
		query = query.Where("price <= ?", *req.MaxPrice)
	}

	if req.MinStock != nil {
		query = query.Where("stock >= ?", *req.MinStock)
	}

	switch req.FilterType {
	case "new":
		query = query.Where("created_at >= NOW() - INTERVAL '30 days'")
	case "offers":
		query = query.Where("discount > 0")
	case "best_sellers":
		query = query.Order("sales DESC")
	}

	return query
}

func (r *FragranceRepository) applySortingAndPagination(query *gorm.DB, req *models.FragranceSearchRequest) *gorm.DB {
	orderClause := fmt.Sprintf("%s %s", req.SortBy, req.SortDir)
	query = query.Order(orderClause)

	query = query.Offset(req.GetOffset()).Limit(req.Limit)

	return query
}

func (r *FragranceRepository) GetAvailableFilters() (*models.FragranceFiltersResponse, error) {
	var filters models.FragranceFiltersResponse

	if err := r.DB.Model(&models.FragranceProduct{}).
		Distinct("brand").
		Where("brand != ''").
		Pluck("brand", &filters.Brands).Error; err != nil {
		return nil, err
	}

	if err := r.DB.Model(&models.FragranceProduct{}).
		Distinct("family").
		Where("family != ''").
		Pluck("family", &filters.Families).Error; err != nil {
		return nil, err
	}

	if err := r.DB.Model(&models.FragranceProduct{}).
		Distinct("gender").
		Where("gender != ''").
		Pluck("gender", &filters.Genders).Error; err != nil {
		return nil, err
	}

	var priceRange struct {
		MinPrice float64
		MaxPrice float64
	}
	if err := r.DB.Model(&models.FragranceProduct{}).
		Select("MIN(price) as min_price, MAX(price) as max_price").
		Scan(&priceRange).Error; err != nil {
		return nil, err
	}

	filters.MinPrice = priceRange.MinPrice
	filters.MaxPrice = priceRange.MaxPrice

	return &filters, nil
}

func (r *FragranceRepository) GetBrands() ([]string, error) {
	var brands []string

	err := r.DB.Model(&models.FragranceProduct{}).
		Where("stock > 0").
		Distinct().
		Pluck("brand", &brands).
		Error

	if err != nil {
		return nil, err
	}

	var filteredBrands []string
	for _, brand := range brands {
		if brand != "" {
			filteredBrands = append(filteredBrands, brand)
		}
	}

	return filteredBrands, nil
}

func (r *FragranceRepository) AddFavorite(userID, fragranceID uint) error {
	var existing models.UserFavorite
	err := r.DB.Where("user_id = ? AND fragrance_id = ?", userID, fragranceID).Take(&existing).Error
	if err == nil {
		return nil
	}
	if !errors.Is(err, gorm.ErrRecordNotFound) {
		return err
	}

	favorite := models.UserFavorite{
		UserID:      userID,
		FragranceID: fragranceID,
	}

	return r.DB.Create(&favorite).Error
}

func (r *FragranceRepository) RemoveFavorite(userID, fragranceID uint) error {
	return r.DB.
		Where("user_id = ? AND fragrance_id = ?", userID, fragranceID).
		Delete(&models.UserFavorite{}).Error
}

func (r *FragranceRepository) FavoriteExists(userID, fragranceID uint) (bool, error) {
	var count int64
	err := r.DB.
		Model(&models.UserFavorite{}).
		Where("user_id = ? AND fragrance_id = ?", userID, fragranceID).
		Count(&count).Error

	if err != nil {
		return false, err
	}

	return count > 0, nil
}
