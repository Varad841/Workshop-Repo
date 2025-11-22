# AppDirect India AI Workshop - Event Registration

A production-ready React SPA with Golang backend and Firestore database for event registration and management.

## Features

- **Hero Section** with call-to-action buttons
- **Sessions & Speakers** grid display
- **Registration Form** with live attendee count
- **Location** section with Google Maps integration
- **Admin Panel** with password protection:
  - Attendee management
  - Speaker CRUD operations
  - Session CRUD operations
  - Statistics dashboard with pie chart

## Tech Stack

- **Frontend**: React 18, Vite, Framer Motion, Recharts
- **Backend**: Golang, Gorilla Mux
- **Database**: Google Firestore
- **Styling**: Modern CSS with animations

## Prerequisites

- Node.js 18+
- Go 1.21+
- Firebase service account JSON file
- Google Cloud Project with Firestore enabled

## Setup

### 1. Environment Variables

Create a `.env` file in the root directory:

```env
# Frontend
VITE_ADMIN_PASSWORD=your_admin_password_here

# Backend
PORT=8080
FIREBASE_SERVICE_ACCOUNT=./firebase-service-account.json
FIRESTORE_COLLECTION_ID=workshop
```

### 2. Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Firestore Database
3. Generate a service account key:
   - Go to Project Settings > Service Accounts
   - Click "Generate new private key"
   - Save the JSON file as `firebase-service-account.json` in the project root

### 3. Install Dependencies

```bash
# Frontend
npm install

# Backend
go mod download
```

## Development

### Run Frontend (Development)

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

### Run Backend

```bash
cd backend
go run main.go
```

Backend will run on `http://localhost:8080`

## Production Build

### Using Docker

```bash
docker build -t appdirect-workshop .
docker run -p 8080:8080 \
  -e PORT=8080 \
  -e FIREBASE_SERVICE_ACCOUNT=/path/to/service-account.json \
  -e FIRESTORE_COLLECTION_ID=workshop \
  -v /path/to/firebase-service-account.json:/root/firebase-service-account.json \
  appdirect-workshop
```

### Manual Build

```bash
# Build frontend
npm run build

# Build backend
cd backend
go build -o server .

# Run (backend serves static files)
./server
```

## API Endpoints

### Attendees
- `GET /api/attendees` - Get all attendees
- `POST /api/attendees` - Create attendee
- `DELETE /api/attendees/{id}` - Delete attendee
- `GET /api/attendees/count` - Get attendee count

### Speakers
- `GET /api/speakers` - Get all speakers
- `POST /api/speakers` - Create speaker
- `PUT /api/speakers/{id}` - Update speaker
- `DELETE /api/speakers/{id}` - Delete speaker

### Sessions
- `GET /api/sessions` - Get all sessions (with speakers)
- `POST /api/sessions` - Create session
- `PUT /api/sessions/{id}` - Update session
- `DELETE /api/sessions/{id}` - Delete session

## Security Notes

- Never commit `firebase-service-account.json` or `.env` files
- Use environment variables for all sensitive data
- Admin password should be strong and stored securely
- In production, implement proper authentication for admin panel

## Project Structure

```
.
├── src/
│   ├── components/      # React components
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Entry point
├── backend/
│   └── main.go          # Go backend server
├── Dockerfile           # Multi-stage Docker build
├── package.json         # Frontend dependencies
├── go.mod              # Go dependencies
└── README.md           # This file
```

## License

MIT



