package services

import (
	"context"
	"ecommerce/internal/constants"
	"ecommerce/internal/initializers"
	"ecommerce/internal/models"
	"ecommerce/internal/models/dto"
	"ecommerce/internal/repository"
	"ecommerce/internal/utils"
	"errors"
	"fmt"
	"log"
	"strconv"
	"time"

	"github.com/openai/openai-go"
	"golang.org/x/crypto/bcrypt"
)

type UserService struct {
	Repo    *repository.UserRepository
	BaseURL string
}

func NewUserService(repo *repository.UserRepository, BaseURL string) *UserService {
	return &UserService{Repo: repo, BaseURL: BaseURL}
}

func (s *UserService) GetAllUsers() ([]models.UserResponse, error) {
	users, err := s.Repo.GetAll()
	if err != nil {
		return nil, err
	}
	var res []models.UserResponse
	for _, u := range users {
		res = append(res, models.ToUserResponse(u))
	}
	return res, nil
}

func (s *UserService) GetUserByID(id string) (*models.UserResponse, error) {
	user, err := s.Repo.GetByID(id)
	if err != nil {
		return nil, err
	}
	res := models.ToUserResponse(*user)
	return &res, nil
}

func (s *UserService) UpdateUserByID(id string, input models.UpdateUserRequest) (*models.UserResponse, error) {
	user, err := s.Repo.GetByID(id)
	if err != nil {
		return nil, err
	}

	updates := models.User{
		Name:     input.Name,
		Email:    input.Email,
		Age:      input.Age,
		Birthday: input.Birthday,
	}

	if err := s.Repo.Update(user, updates); err != nil {
		return nil, err
	}

	returnUser := models.ToUserResponse(*user)
	return &returnUser, nil
}

func (s *UserService) DeleteUserByID(id string) error {
	user, err := s.Repo.GetByID(id)
	if err != nil {
		return err
	}
	return s.Repo.Delete(user)
}

func (s *UserService) CreateUser(input models.CreateUserRequest, checkEmail bool, defaultRole string) (*models.UserResponse, error) {
	if checkEmail && s.Repo.ExistsByEmail(input.Email) {
		return nil, errors.New("usuario ya existe")
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(input.Password), 12)
	if err != nil {
		return nil, errors.New("error al encriptar contraseña")
	}

	today := time.Now()
	age := today.Year() - input.Birthday.Year()

	if today.YearDay() < input.Birthday.YearDay() {
		age--
	}

	user := models.User{
		Name:       input.Name,
		Email:      input.Email,
		Password:   string(hash),
		Age:        uint8(age),
		Birthday:   input.Birthday,
		Role:       defaultRole,
		IsVerified: false,
	}

	if err := s.Repo.Create(&user); err != nil {
		return nil, err
	}

	emailData := utils.NewEmailData(input.Name, "", "", "", "")

	htmlTmpl, errx := utils.NewEmailTemplate("welcome", emailData)
	if errx != nil {
		return nil, errx
	}

	erra := utils.SendEmail(
		"Cliente <"+input.Email+">",
		"Bienvenido",
		"Gracias por registrarte",
		htmlTmpl,
	)

	if erra != nil {
		fmt.Println("Error al enviar correo:", erra)
	}

	response := models.ToUserResponse(user)
	return &response, nil
}

func (s *UserService) Login(input models.LoginRequest) (*models.Tokens, models.UserResponse, error) {
	user, err := s.Repo.FindByEmail(input.Email)

	if err != nil {
		return nil, models.UserResponse{}, errors.New("no user")
	}

	if user == nil {
		return nil, models.UserResponse{}, errors.New("invalid credentials")
	}

	if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(input.Password)); err != nil {
		return nil, models.UserResponse{}, errors.New("credenciales inválidas")
	}

	userResponse := models.ToUserResponse(*user)

	accessToken, err := utils.GenerateJWT(userResponse, 60*24*time.Minute)
	if err != nil {
		return nil, models.UserResponse{}, errors.New("error generando access token")
	}

	refreshToken, err := utils.GenerateJWT(userResponse, 7*24*time.Hour)
	if err != nil {
		return nil, models.UserResponse{}, errors.New("error generando refresh token")
	}

	tokens := &models.Tokens{
		AccessToken:  accessToken,
		RefreshToken: refreshToken,
	}

	return tokens, userResponse, nil
}

func (s *UserService) Refresh(refreshToken string) (*models.Tokens, error) {
	claims, err := utils.ValidateJWT(refreshToken)
	if err != nil {
		return nil, errors.New("invalid refresh token")
	}

	user, err := s.Repo.GetByID(strconv.Itoa(int(claims.UserID)))
	if err != nil {
		return nil, errors.New("user not found")
	}

	userResponse := models.ToUserResponse(*user)

	accessToken, err := utils.GenerateJWT(userResponse, 15*time.Minute)
	if err != nil {
		return nil, errors.New("failed to generate access token")
	}

	newRefreshToken, err := utils.GenerateJWT(userResponse, 7*24*time.Hour)
	if err != nil {
		return nil, errors.New("failed to generate refresh token")
	}

	return &models.Tokens{
		AccessToken:  accessToken,
		RefreshToken: newRefreshToken,
	}, nil
}

func (s *UserService) RegisterAndLogin(input models.CreateUserRequest) (*models.Tokens, *models.UserResponse, error) {
	if s.Repo.ExistsByEmail(input.Email) {
		return nil, nil, errors.New("el usuario ya existe")
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(input.Password), 12)
	if err != nil {
		return nil, nil, errors.New("error al encriptar la contraseña")
	}

	user := models.User{
		Name:     input.Name,
		Email:    input.Email,
		Password: string(hash),
		Birthday: input.Birthday,
		Role:     "user",
	}

	userDTO := models.ToUserResponse(user)

	if err := s.Repo.Create(&user); err != nil {
		return nil, nil, err
	}

	accessToken, err := utils.GenerateJWT(userDTO, time.Hour*24*30)
	if err != nil {
		return nil, nil, errors.New("error generando access token")
	}

	refreshToken, err := utils.GenerateJWT(userDTO, time.Hour*24*30)
	if err != nil {
		return nil, nil, errors.New("error generando refresh token")
	}

	tokens := &models.Tokens{
		AccessToken:  accessToken,
		RefreshToken: refreshToken,
	}

	userResp := models.ToUserResponse(user)

	return tokens, &userResp, nil
}

func (s *UserService) GenerateRecommendation(input dto.PerfumePromptRequest, userID uint) (string, error) {
	resp, err := initializers.OpenAIClient.Chat.Completions.New(context.TODO(), openai.ChatCompletionNewParams{
		Messages: []openai.ChatCompletionMessageParamUnion{
			openai.SystemMessage("Eres un experto perfumista. Recomienda perfumes según estos gustos/preferencias. Sé amable y no respondas nada más que no sea sobre perfumes."),
			openai.UserMessage(input.Prompt),
		},
		Model: openai.ChatModelGPT4o,
	})

	if err != nil {
		return "", err
	}

	recommendation := resp.Choices[0].Message.Content

	err = s.Repo.AddRecommendation(userID, recommendation)
	if err != nil {
		return "", err
	}

	err = s.Repo.AddPrompt(userID, input.Prompt)
	if err != nil {
		return "", err
	}

	return recommendation, nil
}

func (s *UserService) ForgotPassword(email string) error {
	existEmail := s.Repo.ExistsByEmail(email)

	if existEmail {
		log.Println("Existing email")
		token, hashedToken, err := utils.GenerateSecureToken()
		if err != nil {
			log.Println("Error creating password reset token", err, err.Error())
			return err
		}

		expiration := time.Now().Add(24 * time.Hour).Unix()

		erro := s.Repo.SaveResetPasswordToken(email, hashedToken, expiration)
		if erro != nil {
			log.Println("Error saving password reset token", erro, erro.Error())
			return err
		}

		resetURL := fmt.Sprintf("%s/reset-password?token=%s", s.BaseURL, token)

		emailData := utils.NewEmailData("Usuario", "", email, resetURL, "24 horas")
		htmlTmpl, errx := utils.NewEmailTemplate(constants.TemplateRecoveryPassword, emailData)
		if errx != nil {
			return errx
		}

		erra := utils.SendEmail(
			"Cliente <"+email+">",
			"Bienvenido",
			"Cambio de contraseña",
			htmlTmpl,
		)

		if erra != nil {
			fmt.Println("Error al enviar correo:", erra)
		}
	}

	return nil
}

func (s *UserService) ChangePassword(newPassword string, token string) error {
	email, err := utils.ValidateResetToken(s.Repo, token)
	if err != nil {
		return fmt.Errorf("token inválido o expirado")
	}

	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(newPassword), bcrypt.DefaultCost)
	if err != nil {
		return fmt.Errorf("error al hashear la contraseña")
	}

	if err := s.Repo.UpdatePassword(email, string(hashedPassword)); err != nil {
		return fmt.Errorf("no se pudo actualizar la contraseña")
	}

	if err := s.Repo.DeleteAllResetTokensForUser(email); err != nil {
		fmt.Println("No se pudieron eliminar los tokens usados:", err)
	}

	return nil
}
