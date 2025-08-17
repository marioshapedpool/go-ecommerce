package models

import "time"

type UserFavorite struct {
	ID          uint `gorm:"primaryKey"`
	UserID      uint `gorm:"not null"`
	FragranceID uint `gorm:"not null"`
	CreatedAt   time.Time
}
