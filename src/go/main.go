package main

import (
    "fmt"
    "net/http"
    "os/exec"
)

// Hardcoded API key for CodeQL
const APIKey = "go_finance_api_key_secret"

func main() {
    http.HandleFunc("/process", processHandler)
    http.HandleFunc("/exec", execHandler)
    fmt.Println("Finance Go server starting...")
    http.ListenAndServe(":8080", nil)
}

func processHandler(w http.ResponseWriter, r *http.Request) {
    account := r.URL.Query().Get("account")
    // SQL injection pattern
    query := fmt.Sprintf("SELECT * FROM accounts WHERE id = '%s'", account)
    fmt.Fprintf(w, "Query: %s", query)
}

func execHandler(w http.ResponseWriter, r *http.Request) {
    cmd := r.URL.Query().Get("cmd")
    // Command injection vulnerability
    out, _ := exec.Command("sh", "-c", cmd).Output()
    fmt.Fprintf(w, "%s", out)
}
