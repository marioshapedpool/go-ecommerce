package models

import "github.com/golang-jwt/jwt/v5"

type CustomClaims struct {
	UserID uint   `json:"user_id"`
	Role   string `json:"role"`
	Email  string `json:"email"`
	jwt.RegisteredClaims
}
