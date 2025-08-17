package middleware

import (
	"ecommerce/internal/constants"
	"ecommerce/internal/initializers"
	"ecommerce/internal/models"
	"ecommerce/internal/utils"
	"fmt"
	"net/http"
	"strconv"

	"slices"

	"github.com/gin-gonic/gin"
)

func CheckAuthorization(c *gin.Context) {
	tokenString, err := c.Cookie("authorization")
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "authorization cookie not found"})
		fmt.Println("CheckAuthorization")
		c.Abort()
		return
	}

	claims, err := utils.ValidateJWT(tokenString)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
		c.Abort()
		return
	}

	// Aquí puedes obtener directamente el ID como uint si lo prefieres
	c.Set("user_id", claims.UserID)
	c.Set("user_role", claims.Role)
	c.Set("user_email", claims.Email)

	c.Next()
}

func RequireRole(roles ...string) gin.HandlerFunc {
	return func(c *gin.Context) {
		userRole, exists := c.Get("user_role")
		if !exists {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "User role not found"})
			c.Abort()
			return
		}

		role := userRole.(string)
		for _, allowedRole := range roles {
			if role == allowedRole {
				c.Next()
				return
			}
		}

		c.JSON(http.StatusForbidden, gin.H{"error": "Insufficient permissions"})
		c.Abort()
	}
}

func RequirePermission(permission string) gin.HandlerFunc {
	return func(c *gin.Context) {
		userRole, exists := c.Get("user_role")
		if !exists {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "User role not found"})
			c.Abort()
			return
		}

		role := userRole.(string)
		permissions, exists := constants.RolePermissions[role]
		if !exists {
			c.JSON(http.StatusForbidden, gin.H{"error": "Invalid role"})
			c.Abort()
			return
		}

		if slices.Contains(permissions, permission) {
			c.Next()
			return
		}

		c.JSON(http.StatusForbidden, gin.H{"error": "Insufficient permissions"})
		c.Abort()
	}
}

func RequirePermissionNew(permission string) gin.HandlerFunc {
	return func(c *gin.Context) {
		userAny, exists := c.Get("user")
		if !exists {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "Not authenticated"})
			return
		}

		user, ok := userAny.(models.UserResponse) // o UserResponse, según lo que guardes
		if !ok || !utils.HasPermission(user.Role, permission) {
			c.AbortWithStatusJSON(http.StatusForbidden, gin.H{"error": "Access denied"})
			return
		}

		c.Next()
	}
}

func CheckOrderOwnership(c *gin.Context) {
	CheckOwnership("order")(c)
}

func CheckUserOwnership(c *gin.Context) {
	CheckOwnership("user")(c)
}

func isAdminOrSupport(c *gin.Context) bool {
	userRole, exists := c.Get("user_role")
	if !exists {
		return false
	}
	userRoleStr, ok := userRole.(string)
	if !ok {
		return false
	}
	return userRoleStr == constants.RoleAdmin || userRoleStr == constants.RoleSupport
}

func getUserIDFromContext(c *gin.Context) (uint, bool) {
	userIDVal, exists := c.Get("user_id")
	if !exists {
		return 0, false
	}
	userID, ok := userIDVal.(uint)
	return userID, ok
}

func parseIDParam(c *gin.Context, paramName string) (uint, error) {
	idParam := c.Param(paramName)
	if idParam == "" {
		return 0, gin.Error{Err: nil, Type: gin.ErrorTypeBind}
	}

	id, err := strconv.ParseUint(idParam, 10, 32)
	if err != nil {
		return 0, err
	}
	return uint(id), nil
}

func CheckOwnership(resourceType string) gin.HandlerFunc {
	return func(c *gin.Context) {
		if isAdminOrSupport(c) {
			c.Next()
			return
		}

		userID, ok := getUserIDFromContext(c)
		if !ok {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "User ID not found in context"})
			c.Abort()
			return
		}

		resourceID, err := parseIDParam(c, "id")
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid resource ID"})
			c.Abort()
			return
		}

		if !validateOwnership(resourceType, resourceID, userID) {
			c.JSON(http.StatusForbidden, gin.H{"error": "Access denied: not your resource"})
			c.Abort()
			return
		}

		c.Next()
	}
}

func validateOwnership(resourceType string, resourceID, userID uint) bool {
	switch resourceType {
	case "order":
		var order models.Order
		if err := initializers.DB.First(&order, resourceID).Error; err != nil {
			return false
		}
		return order.UserID == userID

	case "user":
		return resourceID == userID

	default:
		return false
	}
}
