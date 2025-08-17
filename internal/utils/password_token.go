package utils

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"errors"
	"time"
)

type TokenValidator interface {
	FindResetToken(hashedToken string) (string /* email */, int64 /* expiry */, error)
}

func GenerateSecureToken() (token string, hashedToken string, err error) {
	// 48 bytes = 64 chars en base64
	b := make([]byte, 48)
	if _, err := rand.Read(b); err != nil {
		return "", "", err
	}

	token = base64.URLEncoding.WithPadding(base64.NoPadding).EncodeToString(b)

	hash := sha256.Sum256([]byte(token))
	hashedToken = base64.URLEncoding.WithPadding(base64.NoPadding).EncodeToString(hash[:])

	return token, hashedToken, nil
}

func ValidateResetToken(repo TokenValidator, rawToken string) (string, error) {
	// Hashear el token recibido del frontend
	hash := sha256.Sum256([]byte(rawToken))
	hashedToken := base64.URLEncoding.WithPadding(base64.NoPadding).EncodeToString(hash[:])

	// Buscar token en la base de datos
	email, expiry, err := repo.FindResetToken(hashedToken)
	if err != nil {
		return "", errors.New("token inválido")
	}

	// Revisar expiración
	if time.Now().Unix() > expiry {
		return "", errors.New("token expirado")
	}

	return email, nil
}
