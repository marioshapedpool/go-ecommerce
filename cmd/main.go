package main

import (
	"ecommerce/internal/initializers"
	"ecommerce/internal/routes"

	"github.com/gin-contrib/cors"
)

func init() {
	initializers.LoadVariables()
	initializers.ConnectDatabase()
	initializers.SyncDatabase()
	initializers.InitMercadoPago()
	initializers.InitOpenAI()
}

func main() {
	r := routes.SetupRouter()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost"}, // o tu frontend
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
		AllowHeaders:     []string{"Origin", "Content-Type"},
		AllowCredentials: true,
	}))
	r.Run()
}
