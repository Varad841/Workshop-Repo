# Environment Variables Setup Guide

## Overview

This project uses environment variables for both frontend (React) and backend (Golang) configuration. Environment variables help keep sensitive data secure and make the application configurable for different environments.

## Frontend Environment Variables

Frontend environment variables must be prefixed with `VITE_` to be accessible in the React application.

### Required Variables

| Variable | Description | Default | Example |
|----------|-------------|---------|---------|
| `VITE_ADMIN_PASSWORD` | Password for admin panel login | `admin123` | `your_secure_password` |
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8080` | `https://api.example.com` |

### How to Use

1. Create a `.env` file in the root directory
2. Add your variables:
   ```env
   VITE_ADMIN_PASSWORD=your_password_here
   VITE_API_BASE_URL=http://localhost:8080
   ```
3. Access in code: `import.meta.env.VITE_ADMIN_PASSWORD`
4. Restart the dev server after changing `.env` file

## Backend Environment Variables

Backend environment variables are read directly from the environment.

### Required Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Server port | `8080` | No |
| `FIREBASE_SERVICE_ACCOUNT` | Path to Firebase service account JSON | - | **Yes** |
| `FIRESTORE_COLLECTION_ID` | Firestore collection identifier | `workshop` | No |
| `ADMIN_PASSWORD` | Admin panel password (should match frontend) | `admin123` | No |

### How to Use

1. Set environment variables before running:
   ```bash
   export PORT=8080
   export FIREBASE_SERVICE_ACCOUNT=./firebase-service-account.json
   export FIRESTORE_COLLECTION_ID=workshop
   export ADMIN_PASSWORD=your_password_here
   ```

2. Or use a `.env` file with a tool like `godotenv` (not included by default)

3. In production, set via:
   - Docker: `docker run -e PORT=8080 ...`
   - Systemd: Environment file
   - Cloud platforms: Environment variables in dashboard

## Complete .env File Example

Create a `.env` file in the project root:

```env
# Frontend Environment Variables
VITE_ADMIN_PASSWORD=admin123
VITE_API_BASE_URL=http://localhost:8080

# Backend Environment Variables
PORT=8080
FIREBASE_SERVICE_ACCOUNT=./firebase-service-account.json
FIRESTORE_COLLECTION_ID=workshop
ADMIN_PASSWORD=admin123
```

## Environment-Specific Configurations

### Development

```env
VITE_ADMIN_PASSWORD=admin123
VITE_API_BASE_URL=http://localhost:8080
PORT=8080
FIREBASE_SERVICE_ACCOUNT=./firebase-service-account.json
FIRESTORE_COLLECTION_ID=workshop
ADMIN_PASSWORD=admin123
```

### Production

```env
VITE_ADMIN_PASSWORD=your_very_secure_password_here
VITE_API_BASE_URL=https://api.yourdomain.com
PORT=8080
FIREBASE_SERVICE_ACCOUNT=/app/firebase-service-account.json
FIRESTORE_COLLECTION_ID=workshop_prod
ADMIN_PASSWORD=your_very_secure_password_here
```

## Security Best Practices

1. **Never commit `.env` files** - Already in `.gitignore`
2. **Use strong passwords** - Especially for `ADMIN_PASSWORD` and `VITE_ADMIN_PASSWORD`
3. **Keep secrets separate** - Use different passwords for dev/staging/prod
4. **Rotate credentials** - Change passwords periodically
5. **Use secrets management** - In production, use services like:
   - AWS Secrets Manager
   - Google Secret Manager
   - HashiCorp Vault
   - Kubernetes Secrets

## Troubleshooting

### Frontend variables not working?

1. Ensure variables start with `VITE_`
2. Restart the dev server (`npm run dev`)
3. Check browser console for errors
4. Verify `.env` file is in the root directory

### Backend can't find Firebase file?

1. Check `FIREBASE_SERVICE_ACCOUNT` path is correct
2. Use absolute path if relative path doesn't work
3. Verify file exists and has correct permissions
4. Check file path in error message

### Admin login not working?

1. Ensure `VITE_ADMIN_PASSWORD` and `ADMIN_PASSWORD` match
2. Check backend is running and accessible
3. Verify API endpoint `/api/admin/login` is working
4. Check browser console and network tab for errors

## Docker Environment Variables

When using Docker, pass environment variables:

```bash
docker run -p 8080:8080 \
  -e PORT=8080 \
  -e FIREBASE_SERVICE_ACCOUNT=/app/firebase-service-account.json \
  -e FIRESTORE_COLLECTION_ID=workshop \
  -e ADMIN_PASSWORD=your_password \
  -v $(pwd)/firebase-service-account.json:/app/firebase-service-account.json:ro \
  appdirect-workshop
```

Or use Docker Compose with `docker-compose.yml`:

```yaml
environment:
  - PORT=8080
  - FIREBASE_SERVICE_ACCOUNT=/app/firebase-service-account.json
  - FIRESTORE_COLLECTION_ID=workshop
  - ADMIN_PASSWORD=your_password
```



