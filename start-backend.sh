#!/bin/bash
# Bash script to start backend with environment variables from .env file

echo "Starting AppDirect Workshop Backend..."

# Load environment variables from .env file
if [ -f .env ]; then
    echo "Loading environment variables from .env file..."
    export $(grep -v '^#' .env | xargs)
else
    echo "Warning: .env file not found. Using system environment variables."
fi

# Check if Firebase service account exists
FIREBASE_PATH=${FIREBASE_SERVICE_ACCOUNT:-./firebase-service-account.json}

if [ ! -f "$FIREBASE_PATH" ]; then
    echo "Error: Firebase service account file not found: $FIREBASE_PATH"
    echo "Please ensure FIREBASE_SERVICE_ACCOUNT is set correctly in .env file"
    exit 1
fi

echo "Firebase service account: $FIREBASE_PATH"

# Start the backend
echo ""
echo "Starting Go backend server..."
cd backend
go run main.go



