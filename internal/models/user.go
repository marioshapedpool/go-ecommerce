package models

import (
	"time"

	"github.com/lib/pq"
)

type User struct {
	ID                     uint   `gorm:"primaryKey"`
	Name                   string `gorm:"type:varchar(100)"`
	Role                   string `gorm:"type:varchar(20);default:'user'" json:"role" binding:"oneof=admin user support"`
	Email                  string `gorm:"uniqueIndex"`
	Password               string `gorm:"not null" json:"-"`
	Age                    uint8
	Birthday               *time.Time
	IsVerified             bool
	PerfumePrompts         pq.StringArray `gorm:"type:text[]"`
	PerfumeRecommendations pq.StringArray `gorm:"type:text[]"`
	PerfumeUpdatedAt       *time.Time
	CreatedAt              time.Time
	UpdatedAt              time.Time
}
