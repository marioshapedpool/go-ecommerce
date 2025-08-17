package controllers

import (
	"ecommerce/internal/errors"
	"ecommerce/internal/models"
	"ecommerce/internal/models/dto"
	"ecommerce/internal/services"
	"log"
	"strconv"

	"net/http"

	"github.com/gin-gonic/gin"
)

type UserController struct {
	Service *services.UserService
}

func NewUserController(service *services.UserService) *UserController {
	return &UserController{Service: service}
}

func (ctrl *UserController) GetAllUsers(c *gin.Context) {
	users, err := ctrl.Service.GetAllUsers()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "No se pudieron obtener los usuarios"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"users": users})
}

func (ctrl *UserController) GetUserByID(c *gin.Context) {
	id := c.Param("id")
	user, err := ctrl.Service.GetUserByID(id)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Usuario no encontrado"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"user": user})
}

func (ctrl *UserController) CreateUser(c *gin.Context) {
	var input models.CreateUserRequest
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	user, err := ctrl.Service.CreateUser(input, false, "user")
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"user": user})
}

func (ctrl *UserController) UpdateUserByID(c *gin.Context) {
	id := c.Param("id")
	var input models.UpdateUserRequest
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	user, err := ctrl.Service.UpdateUserByID(id, input)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"user": user})
}

func (ctrl *UserController) DeleteUserByID(c *gin.Context) {
	id := c.Param("id")
	if err := ctrl.Service.DeleteUserByID(id); err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Usuario no encontrado"})
		return
	}
	c.Status(http.StatusNoContent)
}

func (ctrl *UserController) CreateRecommendation(c *gin.Context) {
	var req dto.PerfumePromptRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not authenticated"})
		return
	}

	recommendation, err := ctrl.Service.GenerateRecommendation(req, userID.(uint))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"msg":            "recommendation created",
		"recommendation": recommendation,
	})
}

// only called by role user
func (ctrl *UserController) Register(c *gin.Context) {
	var req models.CreateUserRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	userResp, err := ctrl.Service.CreateUser(req, true, "user")
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"user": userResp})
}

func (ctrl *UserController) Login(c *gin.Context) {
	var credentials models.LoginRequest
	if err := c.ShouldBindJSON(&credentials); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	tokens, user, err := ctrl.Service.Login(credentials)
	if err != nil {
		if err.Error() == "no user" {
			log.Println("Not user found:", err)
			c.JSON(http.StatusUnauthorized, gin.H{
				"error": "system error",
				"code":  errors.ErrUserNotFound,
			})
		} else if err.Error() == "invalid credentials" {
			log.Println("Invalid credentials:", err)
			c.JSON(http.StatusUnauthorized, gin.H{
				"error": "correo o contraseña inválidos",
				"code":  errors.ErrInvalidCredentials,
			})
		}

		log.Println("Here")
		c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
		return
	}

	c.SetCookie("authorization", tokens.AccessToken, 60*60*24*30, "/", "localhost", true, true)
	c.SetCookie("refresh_token", tokens.RefreshToken, 604800, "/", "localhost", true, true)

	c.JSON(http.StatusOK, user)
}

func (ctrl *UserController) Logout(c *gin.Context) {
	c.SetCookie("authorization", "", -1, "/", "localhost", true, true)
	c.SetCookie("refresh_token", "", -1, "/", "localhost", true, true)

	c.JSON(http.StatusOK, gin.H{"message": "Logout succesful"})
}

func (ctrl *UserController) RefreshToken(c *gin.Context) {
	refreshToken, err := c.Cookie("refresh_token")
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Refresh token not found"})
		return
	}

	tokens, err := ctrl.Service.Refresh(refreshToken)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
		return
	}

	// Set new cookies
	c.SetSameSite(http.SameSiteLaxMode)
	c.SetCookie("authorization", tokens.AccessToken, 900, "/", "localhost", true, true)
	c.SetCookie("refresh_token", tokens.RefreshToken, 604800, "/", "localhost", true, true)

	c.JSON(http.StatusOK, gin.H{"message": "Token refreshed"})
}

func (ctrl *UserController) GetMyUser(c *gin.Context) {
	userID := c.GetUint("user_id")

	user, err := ctrl.Service.GetUserByID(strconv.Itoa(int(userID)))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"user": user})
}

func (ctrl *UserController) ForgotPassword(c *gin.Context) {
	var email models.RecoveryPassword
	if err := c.ShouldBindJSON(&email); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// always respond with StatusOk
	log.Println("In controller")
	_ = ctrl.Service.ForgotPassword(email.Email)

	c.JSON(http.StatusOK, gin.H{"msg": "email sent"})
}

func (ctrl *UserController) ResetPassword(c *gin.Context) {
	token := c.Query("token")
	if token == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Token requerido"})
		return
	}

	var req struct {
		NewPassword string `json:"newPassword" binding:"required,min=8"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	err := ctrl.Service.ChangePassword(req.NewPassword, token)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"msg": "Contraseña cambiada correctamente"})
}

func (ctrl *UserController) SignUpNewsletter(c *gin.Context) {

}
