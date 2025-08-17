package initializers

import (
	"log"
	"os"

	"github.com/mercadopago/sdk-go/pkg/config"
)

var MPConfig *config.Config

func InitMercadoPago() {
	accessToken := os.Getenv("MP_ACCESS_TOKEN")
	if accessToken == "" {
		log.Fatal("MP_ACCESS_TOKEN no está configurado en las variables de entorno")
	}

	cfg, err := config.New(accessToken)
	if err != nil {
		log.Fatal("Error al crear config de MercadoPago:", err)
	}

	MPConfig = cfg

	log.Println("MercadoPago inicializado correctamente")
}
