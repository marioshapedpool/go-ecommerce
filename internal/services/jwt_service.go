package services

import (
	"ecommerce/internal/initializers"
	"ecommerce/internal/models"
	"errors"
	"os"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

type JWTService struct {
	secret string
}

func NewJWTService() *JWTService {
	return &JWTService{secret: os.Getenv("JWT_SECRET")}
}

func (j *JWTService) GenerateToken(userID uint, tokenType string) (string, error) {
	claims := jwt.MapClaims{
		"sub":  userID,
		"type": tokenType,
		"exp":  time.Now().Add(time.Hour * 24 * 30).Unix(), // 30 días
		"iat":  time.Now().Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(os.Getenv("SECRET")))
}

func (j *JWTService) GenerateCustomToken(userID uint, tokenType string, duration time.Duration) (string, error) {
	claims := jwt.MapClaims{
		"sub":  userID,
		"type": tokenType,
		"exp":  time.Now().Add(duration).Unix(),
		"iat":  time.Now().Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(os.Getenv("SECRET")))
}

func (j *JWTService) GenerateVerificationToken(userID uint) (string, error) {
	claims := jwt.MapClaims{
		"user_id": userID,
		"exp":     time.Now().Add(24 * time.Hour).Unix(),
		"type":    "verification",
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(j.secret))
}

func (s *JWTService) ValidateToken(tokenStr string) (models.User, error) {
	token, err := jwt.Parse(tokenStr, func(t *jwt.Token) (interface{}, error) {
		return []byte(os.Getenv("SECRET")), nil
	}, jwt.WithValidMethods([]string{jwt.SigningMethodHS256.Alg()}))
	if err != nil {
		return models.User{}, err
	}

	claims, ok := token.Claims.(jwt.MapClaims)
	if !ok || !token.Valid {
		return models.User{}, errors.New("invalid claims")
	}

	if float64(time.Now().Unix()) > claims["exp"].(float64) {
		return models.User{}, errors.New("token expired")
	}

	var user models.User
	if err := initializers.DB.First(&user, claims["sub"]).Error; err != nil {
		return models.User{}, err
	}

	return user, nil
}

func (j *JWTService) ValidateCustomToken(tokenStr, expectedType string) (models.User, error) {
	token, err := jwt.Parse(tokenStr, func(t *jwt.Token) (interface{}, error) {
		return []byte(os.Getenv("SECRET")), nil
	}, jwt.WithValidMethods([]string{jwt.SigningMethodHS256.Alg()}))
	if err != nil {
		return models.User{}, err
	}

	claims, ok := token.Claims.(jwt.MapClaims)
	if !ok || !token.Valid {
		return models.User{}, errors.New("invalid claims")
	}

	if float64(time.Now().Unix()) > claims["exp"].(float64) {
		return models.User{}, errors.New("token expired")
	}

	if claims["type"] != expectedType {
		return models.User{}, errors.New("invalid token type")
	}

	var user models.User
	if err := initializers.DB.First(&user, claims["sub"]).Error; err != nil {
		return models.User{}, err
	}

	return user, nil
}
