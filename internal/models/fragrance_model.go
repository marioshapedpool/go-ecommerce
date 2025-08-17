package models

import (
	"time"

	"github.com/lib/pq"
)

type FragranceProduct struct {
	ID        uint           `json:"id" gorm:"primaryKey"`
	Name      string         `json:"name" gorm:"not null"`
	Slug      string         `json:"slug" gorm:"uniqueIndex"`
	Brand     string         `json:"brand"`
	Price     float64        `json:"price"`
	Discount  float64        `json:"discount" gorm:"default:0"`
	Sales     int            `json:"-" gorm:"default:0"`
	Stock     int16          `json:"stock"`
	Family    string         `json:"family"`
	Rating    float64        `json:"rating" gorm:"default:0"`
	Gender    string         `json:"gender" gorm:"type:gender_enum;"`
	Photos    pq.StringArray `json:"photos" gorm:"type:text[]"`
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
}

type FragranceUpdateRequest struct {
	Name     *string   `json:"name"`
	Brand    *string   `json:"brand"`
	Price    *float64  `json:"price"`
	Slug     *string   `json:"slug"`
	Discount *float64  `json:"discount"`
	Gender   *string   `json:"gender"`
	Photos   *[]string `json:"photos"`
}

type FragranceRequest struct {
	Name     string   `json:"name" binding:"required"`
	Brand    string   `json:"brand" binding:"required"`
	Price    float64  `json:"price" binding:"required"`
	Stock    int16    `json:"stock"`
	Family   string   `json:"family"`
	Rating   float64  `json:"rating"`
	Gender   string   `json:"gender" binding:"required,oneof=male female unisex"`
	Slug     string   `json:"slug"`
	Photos   []string `json:"photos"`
	Discount float64  `json:"discount"`
}

type FragranceResponse struct {
	ID       uint     `json:"id"`
	Name     string   `json:"name"`
	Brand    string   `json:"brand"`
	Slug     string   `json:"slug" gorm:"uniqueIndex"`
	Price    float64  `json:"price"`
	Discount float64  `json:"discount"`
	Family   string   `json:"family"`
	Rating   float64  `json:"rating"`
	Gender   string   `json:"gender" gorm:"type:gender_enum;"`
	Stock    int16    `json:"stock"`
	Photos   []string `json:"photos"`
}

type FragranceSearchRequest struct {
	Search     string   `form:"search" binding:"omitempty,max=100"`
	Brand      string   `form:"brand" binding:"omitempty,max=50"`
	Family     string   `form:"family" binding:"omitempty,max=50"`
	Gender     string   `form:"gender" binding:"omitempty,oneof=male female unisex"`
	MinPrice   *float64 `form:"min_price" binding:"omitempty,min=0"`
	MaxPrice   *float64 `form:"max_price" binding:"omitempty,min=0"`
	MinStock   *int16   `form:"min_stock" binding:"omitempty,min=0"`
	Page       int      `form:"page" binding:"omitempty,min=1"`
	Limit      int      `form:"limit" binding:"omitempty,min=1,max=100"`
	SortBy     string   `form:"sort_by" binding:"omitempty,oneof=name brand price rating created_at sales"`
	SortDir    string   `form:"sort_dir" binding:"omitempty,oneof=asc desc"`
	FilterType string   `form:"filter_type" binding:"omitempty,oneof=new offers best_sellers"`
}

type FragranceSearchResponse struct {
	Data       []FragranceResponse `json:"data"`
	Total      int64               `json:"total"`
	Page       int                 `json:"page"`
	Limit      int                 `json:"limit"`
	TotalPages int                 `json:"total_pages"`
}

type FragranceFiltersResponse struct {
	Brands   []string `json:"brands"`
	Families []string `json:"families"`
	Genders  []string `json:"genders"`
	MinPrice float64  `json:"min_price"`
	MaxPrice float64  `json:"max_price"`
}

func (r *FragranceSearchRequest) SetDefaults() {
	if r.Page == 0 {
		r.Page = 1
	}
	if r.Limit == 0 {
		r.Limit = 20
	}
	if r.SortBy == "" {
		r.SortBy = "name"
	}
	if r.SortDir == "" {
		r.SortDir = "asc"
	}
}

func (r *FragranceSearchRequest) GetOffset() int {
	return (r.Page - 1) * r.Limit
}

func ToFragranceResponse(f FragranceProduct) FragranceResponse {
	return FragranceResponse{
		ID:       f.ID,
		Slug:     f.Slug,
		Name:     f.Name,
		Brand:    f.Brand,
		Family:   f.Family,
		Rating:   f.Rating,
		Gender:   f.Gender,
		Stock:    f.Stock,
		Discount: f.Discount,
		Price:    f.Price,
		Photos:   f.Photos,
	}
}
