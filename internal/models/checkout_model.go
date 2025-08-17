package models

type PreferenceRequest struct {
	Items []struct {
		ID       string  `json:"id"`
		Title    string  `json:"title"`
		Quantity int     `json:"quantity"`
		Price    float64 `json:"price"`
	} `json:"items"`
	UserEmail string `json:"user_email"`
	OrderID   string `json:"order_id"`
}
