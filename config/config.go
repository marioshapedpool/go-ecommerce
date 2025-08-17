package config

import (
	"os"
)

func GetBaseURLFromArgsOrEnv() string {
	if len(os.Args) > 1 {
		return os.Args[1]
	}

	if envURL := os.Getenv("MI_SITIO_URL"); envURL != "" {
		return envURL
	}

	return "http://localhost:5173"
}
