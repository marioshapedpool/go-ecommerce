package constants

// Roles
const (
	RoleUser    = "user"
	RoleSupport = "support"
	RoleAdmin   = "admin"
)

const (
	PermAuthLogin  = "auth:login"
	PermAuthLogout = "auth:logout"

	PermUserRegister = "users:register"
	PermUserCreate   = "users:create"
	PermUserReadOwn  = "users:read_own"
	PermUserReadAll  = "users:read_all"
	PermUserUpdate   = "users:update"
	PermUserDelete   = "users:delete"

	PermOrderCreate  = "orders:create"
	PermOrderReadOwn = "orders:read_own"
	PermOrderReadAll = "orders:read_all"
	PermOrderUpdate  = "orders:update"
	PermOrderDelete  = "orders:delete"

	PermFragReadAll  = "fragrances:read_all"
	PermFragCreate   = "fragrances:create"
	PermFragUpdate   = "fragrances:update"
	PermFragDelete   = "fragrances:delete"
	PermFragFavorite = "fragrances:favorite"
)

var RolePermissions = map[string][]string{
	RoleUser: {
		PermOrderCreate,
		PermOrderReadOwn,
		PermUserRegister,
		PermUserReadOwn,
		PermAuthLogin,
		PermAuthLogout,
		PermFragReadAll,
		PermFragFavorite,
	},
	RoleSupport: {
		PermUserCreate,
		PermUserReadAll,
		PermUserUpdate,
		PermUserDelete,
		PermOrderReadAll,
		PermOrderDelete,
		PermAuthLogin,
		PermAuthLogout,
	},
	RoleAdmin: {
		PermOrderReadAll,
		PermOrderUpdate,
		PermUserReadAll,
		PermFragReadAll,
		PermFragCreate,
		PermFragUpdate,
		PermFragDelete,
		PermAuthLogin,
		PermAuthLogout,
	},
}
