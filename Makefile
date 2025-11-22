.PHONY: help install dev build run docker-build docker-run clean

help:
	@echo "Available commands:"
	@echo "  make install     - Install all dependencies"
	@echo "  make dev         - Run development servers"
	@echo "  make build        - Build for production"
	@echo "  make run          - Run production server"
	@echo "  make docker-build - Build Docker image"
	@echo "  make docker-run   - Run Docker container"
	@echo "  make clean        - Clean build artifacts"

install:
	npm install
	cd backend && go mod download

dev:
	@echo "Starting development servers..."
	@echo "Frontend: http://localhost:3000"
	@echo "Backend: http://localhost:8080"
	@trap 'kill 0' EXIT; \
	npm run dev & \
	cd backend && go run main.go &

build:
	npm run build
	cd backend && CGO_ENABLED=0 GOOS=linux go build -o ../server .

run:
	cd backend && go run main.go

docker-build:
	docker build -t appdirect-workshop .

docker-run:
	docker run -p 8080:8080 \
		-e PORT=8080 \
		-e FIREBASE_SERVICE_ACCOUNT=/root/firebase-service-account.json \
		-e FIRESTORE_COLLECTION_ID=workshop \
		-v $(PWD)/firebase-service-account.json:/root/firebase-service-account.json:ro \
		appdirect-workshop

clean:
	rm -rf dist node_modules backend/server



