package controllers

import (
	"context"
	"ecommerce/internal/initializers"
	"ecommerce/internal/models"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/mercadopago/sdk-go/pkg/preference"
)

func CreateCheckoutHandler(c *gin.Context) {
	var prefReq models.PreferenceRequest
	if err := c.ShouldBindJSON(&prefReq); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Error al recibir JSON, mal estructurado"})
		return
	}

	var items []preference.ItemRequest

	for _, item := range prefReq.Items {
		items = append(items, preference.ItemRequest{
			ID:         item.ID,
			Title:      item.Title,
			Quantity:   item.Quantity,
			UnitPrice:  item.Price,
			CurrencyID: "MXN",
		})
	}

	fmt.Println("Mi JSON enviado: ", prefReq)

	client := preference.NewClient(initializers.MPConfig)

	request := preference.Request{
		Items: items,
		BackURLs: &preference.BackURLsRequest{
			Success: "https://a69a5da0c243.ngrok-free.app/profile",
			Pending: "https://a69a5da0c243.ngrok-free.app/profile",
			Failure: "https://a69a5da0c243.ngrok-free.app/profile",
		},
		AutoReturn:        "approved",
		Payer:             &preference.PayerRequest{Name: prefReq.UserEmail},
		ExternalReference: prefReq.OrderID,
	}

	fmt.Println("El request de SDK", request)

	resource, err := client.Create(context.Background(), request)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "No se pudo crear la preferencia de pago", "details": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"payment_id": resource.ID,
		"init_point": resource.InitPoint,
	})
}
