package services

import "ecommerce/internal/models"

type AuthService interface {
	ValidateToken(tokenStr string) (models.User, error)
	Login() (models.User, error)
}
