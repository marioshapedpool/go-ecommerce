// initializers/openai.go
package initializers

import (
	"log"
	"os"

	"github.com/openai/openai-go"
	"github.com/openai/openai-go/option"
)

var OpenAIClient openai.Client

func InitOpenAI() {
	apiKey := os.Getenv("OPENAI_API_KEY")
	if apiKey == "" {
		log.Fatal("OPENAI_API_KEY environment variable is required")
	}

	OpenAIClient = openai.NewClient(
		option.WithAPIKey(apiKey),
	)

	log.Println("OpenAI client initialized successfully")
}
