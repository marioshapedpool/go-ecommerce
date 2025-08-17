package models

import "time"

type OrderRequest struct {
	Email           string                 `json:"email" binding:"required,email"`
	PhoneNumber     string                 `json:"phone_number"`
	ShippingAddress ShippingAddressRequest `json:"shipping_address" binding:"required"`
	PaymentMethod   string                 `json:"payment_method" binding:"required,oneof='Cash/Transfer' 'Mercado Pago' 'Credit/Debit Card'"`
	Items           []OrderItemInput       `json:"items" binding:"required"`
	TotalAmount     float64                `json:"total_amount"`
	UpdatedAt       time.Time              `json:"updated_at"`
}

type OrderInput struct {
	Email           string           `json:"email" binding:"required,email"`
	PhoneNumber     string           `json:"phone_number"`
	ShippingAddress ShippingAddress  `json:"shipping_address" binding:"required"`
	PaymentMethod   string           `json:"payment_method" binding:"required,oneof='Cash/Transfer' 'Mercado Pago' 'Credit/Debit Card'"`
	Items           []OrderItemInput `json:"items" binding:"required,min=1"`
}

type OrderItemInput struct {
	ProductID uint `json:"product_id" binding:"required"`
	Quantity  int  `json:"quantity" binding:"required,min=1"`
}

type OrderItemOutput struct {
	ProductID uint    `json:"product_id"`
	Name      string  `json:"name"`
	Brand     string  `json:"brand"`
	Quantity  int     `json:"quantity"`
	Price     float64 `json:"price"`
	Subtotal  float64 `json:"subtotal"`
}

type OrderOutput struct {
	ID              uint              `json:"id"`
	Email           string            `json:"email"`
	PhoneNumber     string            `json:"phone_number,omitempty"`
	ShippingAddress ShippingAddress   `json:"shipping_address"`
	PaymentMethod   string            `json:"payment_method"`
	TotalAmount     float64           `json:"total_amount"`
	Items           []OrderItemOutput `json:"items"`
	Status          string            `json:"status"`
	CreatedAt       time.Time         `json:"created_at"`
}

type EmailReq struct {
	Email string `json:"email" binding:"required,email"`
}

type ShippingAddressRequest struct {
	Street       string `json:"street" binding:"required"`
	Number       string `json:"number" binding:"required"`
	Neighborhood string `json:"neighborhood" binding:"required"`
	City         string `json:"city" binding:"required"`
	State        string `json:"state" binding:"required"`
	PostalCode   string `json:"postal_code" binding:"required"`
	Country      string `json:"country" binding:"required"`
}
