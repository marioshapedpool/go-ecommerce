package utils

import (
	"ecommerce/internal/constants"
	"slices"
)

func HasPermission(role string, permission string) bool {
	perms, ok := constants.RolePermissions[role]
	if !ok {
		return false
	}
	return slices.Contains(perms, permission)
}
