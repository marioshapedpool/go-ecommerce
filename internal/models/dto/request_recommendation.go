package dto

type PerfumePromptRequest struct {
	Prompt string `json:"prompt" binding:"required"`
}
