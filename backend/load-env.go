// +build ignore

package main

import (
	"bufio"
	"log"
	"os"
	"strings"
)

// loadEnvFile loads environment variables from .env file
// This is a simple implementation. For production, consider using godotenv package
func loadEnvFile() {
	envFile := ".env"
	
	// Check if .env exists in current directory or parent directory
	if _, err := os.Stat(envFile); os.IsNotExist(err) {
		// Try parent directory
		envFile = "../.env"
		if _, err := os.Stat(envFile); os.IsNotExist(err) {
			log.Println("No .env file found, using system environment variables")
			return
		}
	}

	file, err := os.Open(envFile)
	if err != nil {
		log.Printf("Warning: Could not open .env file: %v", err)
		return
	}
	defer file.Close()

	scanner := bufio.NewScanner(file)
	for scanner.Scan() {
		line := strings.TrimSpace(scanner.Text())
		
		// Skip empty lines and comments
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		
		// Parse KEY=VALUE
		parts := strings.SplitN(line, "=", 2)
		if len(parts) == 2 {
			key := strings.TrimSpace(parts[0])
			value := strings.TrimSpace(parts[1])
			
			// Remove quotes if present
			if len(value) > 0 && (value[0] == '"' || value[0] == '\'') {
				value = value[1 : len(value)-1]
			}
			
			// Only set if not already set (system env takes precedence)
			if os.Getenv(key) == "" {
				os.Setenv(key, value)
			}
		}
	}

	if err := scanner.Err(); err != nil {
		log.Printf("Error reading .env file: %v", err)
	} else {
		log.Println("Environment variables loaded from .env file")
	}
}



