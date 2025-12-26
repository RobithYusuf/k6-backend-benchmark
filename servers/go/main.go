package main

import (
	"encoding/json"
	"net/http"
	"time"
)

type HealthResponse struct {
	Success   bool   `json:"success"`
	Message   string `json:"message"`
	Version   string `json:"version"`
	Timestamp string `json:"timestamp"`
}

func healthHandler(w http.ResponseWriter, r *http.Request) {
	response := HealthResponse{
		Success:   true,
		Message:   "API is running",
		Version:   "1.0.0",
		Timestamp: time.Now().UTC().Format(time.RFC3339),
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(response)
}

func rootHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{"message": "Go Server"})
}

func main() {
	http.HandleFunc("/api/v1/health", healthHandler)
	http.HandleFunc("/", rootHandler)
	
	println("Server running on port 3006")
	http.ListenAndServe(":3006", nil)
}
