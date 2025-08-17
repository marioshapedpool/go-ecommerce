package repository

import (
	"ecommerce/internal/models"
	"errors"

	"gorm.io/gorm"
)

type UserRepository struct {
	DB *gorm.DB
}

func NewUserRepository(db *gorm.DB) *UserRepository {
	return &UserRepository{DB: db}
}

func (r *UserRepository) GetAll() ([]models.User, error) {
	var users []models.User
	if err := r.DB.Find(&users).Error; err != nil {
		return nil, err
	}
	return users, nil
}

func (r *UserRepository) GetByID(id string) (*models.User, error) {
	var user models.User
	if err := r.DB.First(&user, id).Error; err != nil {
		return nil, err
	}
	return &user, nil
}

func (r *UserRepository) FindByEmail(email string) (*models.User, error) {
	var user models.User
	err := r.DB.Where("email = ?", email).First(&user).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}

	return &user, err
}

func (r *UserRepository) Create(user *models.User) error {
	return r.DB.Create(user).Error
}

func (r *UserRepository) Update(user *models.User, updates models.User) error {
	return r.DB.Model(user).Updates(updates).Error
}

func (r *UserRepository) Delete(user *models.User) error {
	return r.DB.Delete(user).Error
}

func (r *UserRepository) FindByClaims(claims string) error {
	return r.DB.Where("password = ?", claims).Error
}

func (r *UserRepository) ExistsByEmail(email string) bool {
	var user models.User
	err := r.DB.Where("email = ?", email).First(&user).Error
	return err == nil
}

func (r *UserRepository) AddPrompt(userID uint, prompt string) error {
	var user models.User
	if err := r.DB.First(&user, userID).Error; err != nil {
		return err
	}

	user.PerfumePrompts = append(user.PerfumePrompts, prompt)

	return r.DB.Save(&user).Error
}

func (r *UserRepository) AddRecommendation(userID uint, recommendation string) error {
	var user models.User
	if err := r.DB.First(&user, userID).Error; err != nil {
		return err
	}

	user.PerfumeRecommendations = append(user.PerfumeRecommendations, recommendation)

	return r.DB.Save(&user).Error
}

func (r *UserRepository) SaveResetPasswordToken(email string, token string, expiry int64) error {
	resetToken := models.PasswordResetToken{
		UserID:      email,
		Token:       token,
		TokenExpiry: expiry,
	}

	return r.DB.Create(&resetToken).Error
}

func (r *UserRepository) UpdatePassword(email string, newPassword string) error {
	var user models.User

	if err := r.DB.Where("email = ?", email).First(&user).Error; err != nil {
		return err
	}

	user.Password = newPassword

	if err := r.DB.Model(&user).Update("password", newPassword).Error; err != nil {
		return err
	}

	return nil
}

func (r *UserRepository) DeleteAllResetTokensForUser(email string) error {
	return r.DB.Where("user_id = ?", email).Delete(&models.PasswordResetToken{}).Error
}

func (r *UserRepository) FindResetToken(hashedToken string) (string, int64, error) {
	var token models.PasswordResetToken

	if err := r.DB.Where("token = ?", hashedToken).First(&token).Error; err != nil {
		return "", 0, err
	}

	return token.UserID, token.TokenExpiry, nil
}
