package utils

import (
	"fmt"
	"strings"
)

func GenerateUniqueSlug(base string, existsFunc func(string) bool) string {
	slug := strings.ToLower(strings.ReplaceAll(base, " ", "-"))
	originalSlug := slug
	i := 1
	for existsFunc(slug) {
		slug = fmt.Sprintf("%s-%d", originalSlug, i)
		i++
	}
	return slug
}
