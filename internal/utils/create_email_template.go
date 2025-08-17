package utils

import (
	"bytes"
	"ecommerce/internal/constants"
	"ecommerce/internal/models"
	"errors"
	"text/template"
)

func NewEmailTemplate(templateType string, data models.EmailData) (string, error) {
	html, ok := constants.HTMLTemplates[templateType]
	if !ok {
		return "", errors.New("template no encontrado: " + templateType)
	}

	tmpl, err := template.New(templateType).Parse(html)
	if err != nil {
		return "", err
	}

	var buf bytes.Buffer
	err = tmpl.Execute(&buf, data)
	if err != nil {
		return "", err
	}

	return buf.String(), nil
}
