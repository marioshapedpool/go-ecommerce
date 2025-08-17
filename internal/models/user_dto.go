package models

import (
	"time"

	"github.com/lib/pq"
)

type RecoveryPassword struct {
	Email string `json:"email" binding:"omitempty,email"`
}

type ResetPassword struct {
	Token       string `json:"token" binding:"omitempty,token"`
	NewPassword string `json:"new_password" binding:"omitempty,new_password"`
}

type CreateUserRequest struct {
	Name     string     `json:"name" binding:"required,min=2,max=100"`
	Email    string     `json:"email" binding:"required,email"`
	Password string     `json:"password" binding:"required,min=6"`
	Birthday *time.Time `json:"birthday"`
}

type UpdateUserRequest struct {
	Name     string     `json:"name"`
	Email    string     `json:"email" binding:"omitempty,email"`
	Role     string     `json:"role" binding:"oneof=admin user support"`
	Age      uint8      `json:"age"`
	Birthday *time.Time `json:"birthday"`
}

type UserResponse struct {
	ID                     uint           `json:"id"`
	Name                   string         `json:"name"`
	Role                   string         `json:"role"`
	Email                  string         `json:"email"`
	Age                    uint8          `json:"age"`
	PerfumePrompts         pq.StringArray `gorm:"type:text[]"`
	PerfumeRecommendations pq.StringArray `gorm:"type:text[]"`
	PerfumeUpdatedAt       *time.Time
	Birthday               *time.Time `json:"birthday"`
	CreatedAt              time.Time  `json:"created_at"`
	UpdatedAt              time.Time  `json:"updated_at"`
}

func ToUserResponse(u User) UserResponse {
	return UserResponse{
		ID:                     u.ID,
		Name:                   u.Name,
		Email:                  u.Email,
		Role:                   u.Role,
		Age:                    u.Age,
		PerfumePrompts:         u.PerfumePrompts,
		PerfumeRecommendations: u.PerfumeRecommendations,
		PerfumeUpdatedAt:       u.PerfumeUpdatedAt,
		Birthday:               u.Birthday,
		CreatedAt:              u.CreatedAt,
		UpdatedAt:              u.UpdatedAt,
	}
}

type LoginDTO struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required"`
}
