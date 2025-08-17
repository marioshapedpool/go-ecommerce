package models

type PasswordResetToken struct {
	UserID      string `gorm:"column:user_id;primaryKey"`
	Token       string `gorm:"primaryKey"`
	TokenExpiry int64  `gorm:"column:token_expiry"`
}
