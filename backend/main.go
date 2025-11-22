package main

import (
	"bufio"
	"context"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"cloud.google.com/go/firestore"
	firebase "firebase.google.com/go/v4"
	"firebase.google.com/go/v4/auth"
	"github.com/gorilla/mux"
	"github.com/rs/cors"
	"google.golang.org/api/option"
)

var (
	firestoreClient *firestore.Client
	authClient      *auth.Client
	collectionID    string
	adminPassword   string
)

type Attendee struct {
	ID          string    `json:"id"`
	Name        string    `json:"name"`
	Email       string    `json:"email"`
	Designation string    `json:"designation"`
	CreatedAt   time.Time `json:"createdAt"`
}

type Speaker struct {
	ID    string `json:"id"`
	Name  string `json:"name"`
	Title string `json:"title"`
	Bio   string `json:"bio"`
}

type Session struct {
	ID          string   `json:"id"`
	Title       string   `json:"title"`
	Description string   `json:"description"`
	Time        string   `json:"time"`
	SpeakerIDs  []string `json:"speakerIds,omitempty"`
	Speakers    []Speaker `json:"speakers,omitempty"`
}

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

func init() {
	// Load .env file first (if exists)
	loadEnvFile()
	
	collectionID = os.Getenv("FIRESTORE_COLLECTION_ID")
	if collectionID == "" {
		collectionID = "workshop"
		log.Println("Using default FIRESTORE_COLLECTION_ID: workshop")
	}

	adminPassword = os.Getenv("ADMIN_PASSWORD")
	if adminPassword == "" {
		adminPassword = "admin123" // Default for development
		log.Println("Warning: ADMIN_PASSWORD not set, using default (admin123)")
	}

	ctx := context.Background()
	
	// Initialize Firebase
	serviceAccountPath := os.Getenv("FIREBASE_SERVICE_ACCOUNT")
	if serviceAccountPath == "" {
		log.Fatal("FIREBASE_SERVICE_ACCOUNT environment variable is required")
	}
	
	// Check if file exists and resolve path
	if _, err := os.Stat(serviceAccountPath); os.IsNotExist(err) {
		// Try relative path from backend directory (remove ./ prefix if present)
		cleanPath := strings.TrimPrefix(serviceAccountPath, "./")
		parentPath := filepath.Join("..", cleanPath)
		if _, err := os.Stat(parentPath); err == nil {
			serviceAccountPath = parentPath
			log.Printf("Found Firebase service account at: %s", serviceAccountPath)
		} else {
			log.Fatalf("Firebase service account file not found at: %s or %s", serviceAccountPath, parentPath)
		}
	} else {
		log.Printf("Using Firebase service account at: %s", serviceAccountPath)
	}

	opt := option.WithCredentialsFile(serviceAccountPath)
	app, err := firebase.NewApp(ctx, nil, opt)
	if err != nil {
		log.Fatalf("Error initializing Firebase app: %v", err)
	}

	firestoreClient, err = app.Firestore(ctx)
	if err != nil {
		log.Fatalf("Error initializing Firestore: %v", err)
	}

	authClient, err = app.Auth(ctx)
	if err != nil {
		log.Fatalf("Error initializing Auth: %v", err)
	}
}

func main() {
	r := mux.NewRouter()

	// CORS middleware
	c := cors.New(cors.Options{
		AllowedOrigins: []string{"*"},
		AllowedMethods: []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders: []string{"*"},
	})

	// API routes
	api := r.PathPrefix("/api").Subrouter()
	
	// Attendees
	api.HandleFunc("/attendees", getAttendees).Methods("GET")
	api.HandleFunc("/attendees", createAttendee).Methods("POST")
	api.HandleFunc("/attendees/{id}", deleteAttendee).Methods("DELETE")
	api.HandleFunc("/attendees/count", getAttendeeCount).Methods("GET")

	// Speakers
	api.HandleFunc("/speakers", getSpeakers).Methods("GET")
	api.HandleFunc("/speakers", createSpeaker).Methods("POST")
	api.HandleFunc("/speakers/{id}", updateSpeaker).Methods("PUT")
	api.HandleFunc("/speakers/{id}", deleteSpeaker).Methods("DELETE")

	// Sessions
	api.HandleFunc("/sessions", getSessions).Methods("GET")
	api.HandleFunc("/sessions", createSession).Methods("POST")
	api.HandleFunc("/sessions/{id}", updateSession).Methods("PUT")
	api.HandleFunc("/sessions/{id}", deleteSession).Methods("DELETE")

	// Admin
	api.HandleFunc("/admin/login", adminLogin).Methods("POST")
	api.HandleFunc("/health", healthCheck).Methods("GET")

	// Serve static files (React build)
	staticDir := os.Getenv("STATIC_DIR")
	if staticDir == "" {
		staticDir = "./static"
	}
	
	// Only serve static files if directory exists
	if _, err := os.Stat(staticDir); err == nil {
		fs := http.FileServer(http.Dir(staticDir))
		r.PathPrefix("/").HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			// Don't serve static files for API routes
			if strings.HasPrefix(r.URL.Path, "/api") {
				http.NotFound(w, r)
				return
			}
			
			// Try to serve the requested file
			path := filepath.Join(staticDir, r.URL.Path)
			if _, err := os.Stat(path); os.IsNotExist(err) {
				// If file doesn't exist, serve index.html for SPA routing
				indexPath := filepath.Join(staticDir, "index.html")
				if _, err := os.Stat(indexPath); err == nil {
					http.ServeFile(w, r, indexPath)
				} else {
					http.NotFound(w, r)
				}
				return
			}
			fs.ServeHTTP(w, r)
		})
	} else {
		// If static directory doesn't exist, just handle API routes
		log.Println("Static directory not found, serving API only")
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server starting on port %s", port)
	log.Fatal(http.ListenAndServe(":"+port, c.Handler(r)))
}

// Attendee handlers
func getAttendees(w http.ResponseWriter, r *http.Request) {
	ctx := context.Background()
	iter := firestoreClient.Collection(collectionID).Doc("data").Collection("attendees").Documents(ctx)
	
	var attendees []Attendee
	for {
		doc, err := iter.Next()
		if err != nil {
			break
		}
		var attendee Attendee
		doc.DataTo(&attendee)
		attendee.ID = doc.Ref.ID
		attendees = append(attendees, attendee)
	}

	json.NewEncoder(w).Encode(attendees)
}

func createAttendee(w http.ResponseWriter, r *http.Request) {
	var attendee Attendee
	if err := json.NewDecoder(r.Body).Decode(&attendee); err != nil {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusBadRequest)
		json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
		return
	}

	// Check if email already exists
	ctx := context.Background()
	iter := firestoreClient.Collection(collectionID).Doc("data").Collection("attendees").Where("Email", "==", attendee.Email).Documents(ctx)
	docs, _ := iter.GetAll()
	if len(docs) > 0 {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusConflict)
		json.NewEncoder(w).Encode(map[string]string{"error": "Email already registered"})
		return
	}

	attendee.CreatedAt = time.Now()
	ref, _, err := firestoreClient.Collection(collectionID).Doc("data").Collection("attendees").Add(ctx, attendee)
	if err != nil {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusInternalServerError)
		json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
		return
	}

	attendee.ID = ref.ID
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(attendee)
}

func deleteAttendee(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id := vars["id"]

	ctx := context.Background()
	_, err := firestoreClient.Collection(collectionID).Doc("data").Collection("attendees").Doc(id).Delete(ctx)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusOK)
}

func getAttendeeCount(w http.ResponseWriter, r *http.Request) {
	ctx := context.Background()
	iter := firestoreClient.Collection(collectionID).Doc("data").Collection("attendees").Documents(ctx)
	
	count := 0
	for {
		_, err := iter.Next()
		if err != nil {
			break
		}
		count++
	}

	json.NewEncoder(w).Encode(map[string]int{"count": count})
}

// Speaker handlers
func getSpeakers(w http.ResponseWriter, r *http.Request) {
	ctx := context.Background()
	iter := firestoreClient.Collection(collectionID).Doc("data").Collection("speakers").Documents(ctx)
	
	var speakers []Speaker
	for {
		doc, err := iter.Next()
		if err != nil {
			break
		}
		var speaker Speaker
		doc.DataTo(&speaker)
		speaker.ID = doc.Ref.ID
		speakers = append(speakers, speaker)
	}

	json.NewEncoder(w).Encode(speakers)
}

func createSpeaker(w http.ResponseWriter, r *http.Request) {
	var speaker Speaker
	if err := json.NewDecoder(r.Body).Decode(&speaker); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	ctx := context.Background()
	ref, _, err := firestoreClient.Collection(collectionID).Doc("data").Collection("speakers").Add(ctx, speaker)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	speaker.ID = ref.ID
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(speaker)
}

func updateSpeaker(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id := vars["id"]

	var speaker Speaker
	if err := json.NewDecoder(r.Body).Decode(&speaker); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	ctx := context.Background()
	_, err := firestoreClient.Collection(collectionID).Doc("data").Collection("speakers").Doc(id).Set(ctx, speaker)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	speaker.ID = id
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(speaker)
}

func deleteSpeaker(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id := vars["id"]

	ctx := context.Background()
	_, err := firestoreClient.Collection(collectionID).Doc("data").Collection("speakers").Doc(id).Delete(ctx)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusOK)
}

// Session handlers
func getSessions(w http.ResponseWriter, r *http.Request) {
	ctx := context.Background()
	
	// Get sessions
	iter := firestoreClient.Collection(collectionID).Doc("data").Collection("sessions").Documents(ctx)
	var sessions []Session
	for {
		doc, err := iter.Next()
		if err != nil {
			break
		}
		var session Session
		doc.DataTo(&session)
		session.ID = doc.Ref.ID

		// Get speakers for this session
		if len(session.SpeakerIDs) > 0 {
			var speakers []Speaker
			for _, speakerID := range session.SpeakerIDs {
				speakerDoc, err := firestoreClient.Collection(collectionID).Doc("data").Collection("speakers").Doc(speakerID).Get(ctx)
				if err == nil {
					var speaker Speaker
					speakerDoc.DataTo(&speaker)
					speaker.ID = speakerDoc.Ref.ID
					speakers = append(speakers, speaker)
				}
			}
			session.Speakers = speakers
		}

		sessions = append(sessions, session)
	}

	json.NewEncoder(w).Encode(sessions)
}

func createSession(w http.ResponseWriter, r *http.Request) {
	var session Session
	if err := json.NewDecoder(r.Body).Decode(&session); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	ctx := context.Background()
	ref, _, err := firestoreClient.Collection(collectionID).Doc("data").Collection("sessions").Add(ctx, session)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	session.ID = ref.ID
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(session)
}

func updateSession(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id := vars["id"]

	var session Session
	if err := json.NewDecoder(r.Body).Decode(&session); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	ctx := context.Background()
	_, err := firestoreClient.Collection(collectionID).Doc("data").Collection("sessions").Doc(id).Set(ctx, session)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	session.ID = id
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(session)
}

func deleteSession(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id := vars["id"]

	ctx := context.Background()
	_, err := firestoreClient.Collection(collectionID).Doc("data").Collection("sessions").Doc(id).Delete(ctx)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusOK)
}

// Admin handlers
func adminLogin(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Password string `json:"password"`
	}
	
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusBadRequest)
		json.NewEncoder(w).Encode(map[string]string{"error": "Invalid request"})
		return
	}

	if req.Password == adminPassword {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]bool{"success": true})
	} else {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusUnauthorized)
		json.NewEncoder(w).Encode(map[string]string{"error": "Invalid password"})
	}
}

func healthCheck(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{
		"status": "ok",
		"service": "AppDirect India AI Workshop API",
	})
}

