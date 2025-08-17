package initializers

import (
	"ecommerce/internal/models"
	"fmt"
	"strings"
)

func GenerateSlug(name, brand string, id uint) string {
	base := strings.ToLower(name + "-" + brand)
	slug := strings.ReplaceAll(base, " ", "-")
	return fmt.Sprintf("%s-%d", slug, id) // garantiza unicidad
}

func GenerateSlugsForFragrances() {
	println("🔄 Generando slugs para fragancias existentes...")

	var products []models.FragranceProduct
	result := DB.Find(&products)
	if result.Error != nil {
		panic("Error al obtener fragancias: " + result.Error.Error())
	}

	for _, product := range products {
		slug := GenerateSlug(product.Name, product.Brand, product.ID)
		DB.Model(&product).Update("slug", slug)
	}

	println("✅ Slugs generados correctamente!")
}

func init() {
	LoadVariables()
	ConnectDatabase()
}

func EnsureDefaultStockForFragrances() {
	println("🔍 Verificando stock de fragancias...")

	var products []models.FragranceProduct
	if err := DB.Find(&products).Error; err != nil {
		panic("Error al obtener fragancias: " + err.Error())
	}

	for _, product := range products {
		if product.Stock == 0 { // puedes cambiar a <= 0 si prefieres
			DB.Model(&product).Update("stock", 100)
			fmt.Printf("🔧 Stock actualizado para '%s' (%s) a 100\n", product.Name, product.Brand)
		}
	}

	println("✅ Stock verificado y corregido si era necesario!")
}

func FullfilRecomendations() {
	var users []models.User
	result := DB.Find(&users)
	if result.Error != nil {
		panic("Error al obtener usuarios: " + result.Error.Error())
	}

	for _, user := range users {
		if len(user.PerfumePrompts) == 0 {
			continue
		}

		if len(user.PerfumeRecommendations) > 0 {
			continue
		}

		var recommendations []string
		for _, prompt := range user.PerfumePrompts {
			recommendations = append(recommendations, "Recomendación para: "+prompt)
		}

		user.PerfumeRecommendations = recommendations
		DB.Save(&user)
	}
}

// internal/initializers/syncDatabase.go

func dropPerfumeColumns() {
	println("Eliminando columnas de perfume existentes...")

	// Eliminar columnas problemáticas
	if DB.Migrator().HasColumn(&models.User{}, "perfume_prompts") {
		if err := DB.Migrator().DropColumn(&models.User{}, "perfume_prompts"); err != nil {
			println("Error eliminando perfume_prompts:", err.Error())
		} else {
			println("✅ Columna perfume_prompts eliminada")
		}
	}

	if DB.Migrator().HasColumn(&models.User{}, "perfume_recommendations") {
		if err := DB.Migrator().DropColumn(&models.User{}, "perfume_recommendations"); err != nil {
			println("Error eliminando perfume_recommendations:", err.Error())
		} else {
			println("✅ Columna perfume_recommendations eliminada")
		}
	}

	println("Columnas eliminadas exitosamente")
}

func SyncDatabase() {
	println("Intentando migración...")

	// Eliminar columnas problemáticas ANTES de la migración
	//dropPerfumeColumns()

	err := DB.AutoMigrate(
		&models.User{},
		&models.FragranceProduct{},
		&models.Order{},
		&models.OrderItems{},
	)

	if err != nil {
		panic("Failed to migrate database: " + err.Error())
	}

	println("✅ Migración completada exitosamente!")
}
