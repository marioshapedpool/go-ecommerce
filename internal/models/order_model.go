package models

import (
	"time"

	"gorm.io/gorm"
)

type ShippingAddress struct {
	Street       string `json:"street"`
	Number       string `json:"number"`
	Neighborhood string `json:"neighborhood"`
	City         string `json:"city"`
	State        string `json:"state"`
	PostalCode   string `json:"postal_code"`
	Country      string `json:"country"`
}

type Order struct {
	ID              uint            `json:"id" gorm:"primaryKey"`
	UserID          uint            `json:"user_id"`
	Email           string          `json:"email"`
	PhoneNumber     string          `json:"phone_number"`
	ShippingAddress ShippingAddress `json:"shipping_address" gorm:"embedded"`
	PaymentMethod   string          `json:"payment_method"`
	Status          string          `json:"status" gorm:"default:'pending'"`
	TotalAmount     float64         `json:"total_amount"`
	Items           []OrderItems    `json:"items" gorm:"foreignKey:OrderID"`
	CreatedAt       time.Time       `json:"created_at"`
	UpdatedAt       time.Time       `json:"updated_at"`
	DeletedAt       gorm.DeletedAt  `json:"-" gorm:"index"`
}

type OrderItems struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	OrderID   uint      `json:"order_id" gorm:"index"`
	ProductID uint      `json:"product_id"`
	Name      string    `json:"name"`
	Brand     string    `json:"brand"`
	Quantity  int       `json:"quantity"`
	Price     float64   `json:"price"`
	Subtotal  float64   `json:"subtotal"` // quantity * price
	CreatedAt time.Time `json:"created_at"`
}
