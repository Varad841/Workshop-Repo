# Multi-stage build for React frontend
FROM node:18-alpine AS frontend-build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
RUN npm run build

# Go backend
FROM golang:1.21-alpine AS backend-build
WORKDIR /app
COPY go.mod go.sum* ./
RUN go mod download
COPY backend/ ./backend/
WORKDIR /app/backend
RUN CGO_ENABLED=0 GOOS=linux go build -o server .

# Final stage
FROM alpine:latest
RUN apk --no-cache add ca-certificates
WORKDIR /root/

# Copy frontend build
COPY --from=frontend-build /app/dist ./static

# Copy backend binary
COPY --from=backend-build /app/backend/server .

# Expose port
EXPOSE 8080

# Run backend (which will serve static files)
CMD ["./server"]



