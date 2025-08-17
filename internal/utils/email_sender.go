package utils

import (
	"bytes"
	"fmt"
	"mime/multipart"
	"net/http"
	"os"
)

func SendEmail(to, subject, plainBody, htmlBody string) error {
	url := "https://smtp.maileroo.com/send"
	method := "POST"

	payload := &bytes.Buffer{}
	writer := multipart.NewWriter(payload)

	_ = writer.WriteField("from", "Mario <"+os.Getenv("FROM")+">")
	_ = writer.WriteField("to", to)
	_ = writer.WriteField("subject", subject)
	_ = writer.WriteField("plain", plainBody)
	_ = writer.WriteField("html", htmlBody)

	if err := writer.Close(); err != nil {
		return fmt.Errorf("error closing writer: %w", err)
	}

	req, err := http.NewRequest(method, url, payload)
	if err != nil {
		return fmt.Errorf("error creating request: %w", err)
	}

	apiKey := os.Getenv("MAILEROO_API_KEY")
	if apiKey == "" {
		return fmt.Errorf("MAILEROO_API_KEY environment variable not set")
	}

	req.Header.Set("X-API-Key", apiKey)
	req.Header.Set("Content-Type", writer.FormDataContentType())

	client := &http.Client{}
	res, err := client.Do(req)
	if err != nil {
		return fmt.Errorf("error sending request: %w", err)
	}
	defer res.Body.Close()

	if res.StatusCode >= 400 {
		return fmt.Errorf("email sending failed with status: %s", res.Status)
	}

	return nil
}
