package utils

import (
	"ecommerce/internal/models"
	"time"
)

func NewEmailData(name, username, email, resetURL, exp string) models.EmailData {
	return models.EmailData{
		Name:           name,
		UserName:       username,
		Email:          email,
		ResetURL:       resetURL,
		ExpirationTime: exp,
		CompanyName:    "Fragrancisco",
		SupportEmail:   "no hay, no existe",
		Year:           time.Now().Year(),
		WebsiteURL:     "https://fragrancisco.com",
	}
}
