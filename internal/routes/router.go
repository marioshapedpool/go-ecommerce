package routes

import (
	"ecommerce/config"
	"ecommerce/internal/constants"
	"ecommerce/internal/controllers"
	"ecommerce/internal/initializers"
	"ecommerce/internal/middleware"
	"ecommerce/internal/repository"
	"ecommerce/internal/services"

	"github.com/gin-gonic/gin"
)

func SetupRouter() *gin.Engine {
	r := gin.Default()

	userRepo := repository.NewUserRepository(initializers.DB)
	orderRepo := repository.NewOrderRepository(initializers.DB)
	fragranceRepo := repository.NewFragranceRepository(initializers.DB)

	userService := services.NewUserService(userRepo, config.GetBaseURLFromArgsOrEnv())
	orderService := services.NewOrderService(orderRepo, userRepo, fragranceRepo)
	fragranceService := services.NewFragranceService(fragranceRepo)

	userController := controllers.NewUserController(userService)
	orderController := controllers.NewOrderController(orderService)
	fragranceController := controllers.NewFragranceController(fragranceService)

	v1 := r.Group("/api/v1")
	{
		// --- Public ---
		v1.POST("/auth/login", userController.Login)
		v1.POST("/auth/signup", userController.Register)
		v1.POST("/auth/refresh", userController.RefreshToken)
		v1.POST("/auth/forgot-password", userController.ForgotPassword)
		v1.POST("/auth/reset-password", userController.ResetPassword)

		v1.GET("/brands", fragranceController.GetBrands)

		v1.GET("/fragrances", fragranceController.GetAll)
		v1.GET("/fragrances/:slug", fragranceController.GetBySlug)
		v1.GET("/fragrances/search", fragranceController.SearchFragances)
		v1.GET("/fragrances/filters", fragranceController.GetAvailableFilters)
		// v1.POST("/newsletter", fragranceController.SignUpNewsletter)

		protected := v1.Group("/")
		protected.Use(middleware.CheckAuthorization)
		{
			protected.POST("/auth/logout", userController.Logout)
			protected.POST("/orders", middleware.RequirePermission("orders:create"), orderController.Create)
			protected.GET("/my-orders", middleware.RequirePermission("orders:read_own"), orderController.GetMyOrders)
			protected.GET("/user", middleware.RequirePermission("users:read_own"), userController.GetMyUser)
			protected.POST("/preference", middleware.RequirePermission("orders:create"), controllers.CreateCheckoutHandler)
			protected.POST("/recommendation", middleware.RequirePermission("users:read_own"), userController.CreateRecommendation)
			protected.POST("/toggle-favorite", middleware.RequirePermission("fragrances:favorite"), fragranceController.ToggleFavorite)
			protected.GET("/is-favorite/:fragrance_id", middleware.RequirePermission("fragrances:favorite"), fragranceController.IsFavorite)

			protected.GET("/orders/:id",
				middleware.RequirePermission("orders:read_own"),
				middleware.CheckOrderOwnership,
				orderController.GetByID,
			)

			protected.GET("/users/:id",
				middleware.RequirePermission("users:read_own"),
				middleware.CheckUserOwnership,
				userController.GetUserByID,
			)

			support := protected.Group("/")
			support.Use(middleware.RequireRole(constants.RoleSupport, constants.RoleAdmin))
			{
				support.GET("/users", middleware.RequirePermission("users:read_all"), userController.GetAllUsers)
				support.POST("/users", middleware.RequirePermission("users:create"), userController.CreateUser)
				support.PUT("/users/:id", middleware.RequirePermission("users:update"), userController.UpdateUserByID)
				support.GET("/orders", middleware.RequirePermission("orders:read_all"), orderController.GetAll)
			}

			admin := protected.Group("/")
			admin.Use(middleware.RequireRole(constants.RoleAdmin))
			{
				admin.GET("/fragrances/full", fragranceController.GetFull)
				admin.DELETE("/users/:id", middleware.RequirePermission("users:delete"), userController.DeleteUserByID)
				admin.PUT("/orders/:id", middleware.RequirePermission("orders:update"), orderController.Update)
				admin.DELETE("/orders/:id", middleware.RequirePermission("orders:delete"), orderController.Delete)

				admin.POST("/fragrances", middleware.RequirePermission("fragrances:create"), fragranceController.Create)
				admin.PUT("/fragrances/:id", middleware.RequirePermission("fragrances:update"), fragranceController.Update)
				admin.DELETE("/fragrances/:id", middleware.RequirePermission("fragrances:delete"), fragranceController.Delete)
			}
		}
	}

	return r
}
