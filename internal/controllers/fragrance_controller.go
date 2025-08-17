package controllers

import (
	"ecommerce/internal/models"
	"ecommerce/internal/services"
	"log"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

type FragranceController struct {
	Service *services.FragranceService
}

func NewFragranceController(service *services.FragranceService) *FragranceController {
	return &FragranceController{Service: service}
}

func (fc *FragranceController) Create(c *gin.Context) {
	var input models.FragranceRequest
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	res, err := fc.Service.Create(input)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Error al crear fragancia"})
		return
	}
	c.JSON(http.StatusCreated, res)
}

func (fc *FragranceController) GetAll(c *gin.Context) {
	fragrances, err := fc.Service.GetAll()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Error al obtener fragancias"})
		return
	}
	c.JSON(http.StatusOK, fragrances)
}

func (fc *FragranceController) GetByID(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}
	res, err := fc.Service.GetByID(uint(id))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Fragancia no encontrada"})
		return
	}
	c.JSON(http.StatusOK, res)
}

func (fc *FragranceController) GetBySlug(c *gin.Context) {
	slug := c.Param("slug")

	res, err := fc.Service.GetBySlug(slug)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "fragrance not found by slug"})
		return
	}

	c.JSON(http.StatusOK, res)
}

func (fc *FragranceController) Update(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}

	var input models.FragranceUpdateRequest
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	res, err := fc.Service.Update(uint(id), input)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Error al actualizar fragancia"})
		return
	}
	c.JSON(http.StatusOK, res)
}

func (fc *FragranceController) Delete(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}
	if err := fc.Service.Delete(uint(id)); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Error eliminando fragancia"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Fragancia eliminada correctamente"})
}

func (fc *FragranceController) SearchFragances(c *gin.Context) {
	var req models.FragranceSearchRequest

	if err := c.ShouldBindQuery(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "wrong parameters",
			"details": err.Error(),
		})
		return
	}

	res, err := fc.Service.SearchFragrances(&req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "searching products error",
			"details": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, res)
}

func (fc *FragranceController) GetAvailableFilters(c *gin.Context) {
	filters, err := fc.Service.GetAvailableFilters()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Error al obtener filtros",
			"details": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, filters)
}

func (fc *FragranceController) GetBrands(c *gin.Context) {
	brands, err := fc.Service.GetBrands()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to get brands",
			"details": err.Error(),
		})
		return
	}

	if brands == nil {
		brands = []string{}
	}

	c.JSON(http.StatusOK, brands)
}

func (fc *FragranceController) GetFull(c *gin.Context) {
	fragrances, err := fc.Service.GetFull()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Error al obtener fragancias"})
		return
	}
	c.JSON(http.StatusOK, fragrances)
}

func (ctrl *FragranceController) ToggleFavorite(c *gin.Context) {
	var body struct {
		FragranceID uint `json:"fragrance_id"`
	}

	if err := c.BindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request"})
		return
	}

	userIDInterface, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}
	userID := userIDInterface.(uint)

	log.Println(userID, body.FragranceID)
	status, err := ctrl.Service.ToggleFavorite(userID, body.FragranceID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not toggle favorite"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": status})
}

func (ctrl *FragranceController) IsFavorite(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
		return
	}

	fragranceIDParam := c.Param("fragrance_id")

	fragranceID, err := strconv.ParseUint(fragranceIDParam, 10, 32)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid fragrance ID"})
		return
	}

	exists, err = ctrl.Service.FavoriteExists(userID.(uint), uint(fragranceID))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "error checking favorite"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"isFavorite": exists})
}
