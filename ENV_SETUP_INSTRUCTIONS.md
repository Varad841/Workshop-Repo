# Environment Variables Setup Instructions

## Quick Setup

Since `.env` files are protected, please **manually create** a `.env` file in the root directory with the following content:

```env
# Frontend Environment Variables (must start with VITE_)
VITE_ADMIN_PASSWORD=admin123
VITE_API_BASE_URL=http://localhost:8080

# Backend Environment Variables
PORT=8080
FIREBASE_SERVICE_ACCOUNT=./firebase-service-account.json
FIRESTORE_COLLECTION_ID=workshop
ADMIN_PASSWORD=admin123
```

## Step-by-Step Instructions

### 1. Create .env File

**Windows (PowerShell):**
```powershell
New-Item -Path .env -ItemType File
```

**Windows (Command Prompt):**
```cmd
type nul > .env
```

**Linux/Mac:**
```bash
touch .env
```

### 2. Add Content to .env

Open `.env` in your editor and paste:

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

### 3. Verify Firebase Service Account

Ensure `firebase-service-account.json` exists in the root directory (already created).

### 4. Update Passwords (Recommended)

Change `admin123` to a strong password in both:
- `VITE_ADMIN_PASSWORD` (frontend)
- `ADMIN_PASSWORD` (backend)

They should match!

## Configuration Details

### Frontend Variables

- **VITE_ADMIN_PASSWORD**: Password for admin panel (must match backend)
- **VITE_API_BASE_URL**: Backend API URL (default: http://localhost:8080)

### Backend Variables

- **PORT**: Server port (default: 8080)
- **FIREBASE_SERVICE_ACCOUNT**: Path to Firebase service account JSON
- **FIRESTORE_COLLECTION_ID**: Firestore collection name (default: workshop)
- **ADMIN_PASSWORD**: Admin password (must match frontend)

## Testing the Configuration

### 1. Test Backend Connection

```bash
# Start backend
cd backend
go run main.go

# In another terminal, test health endpoint
curl http://localhost:8080/api/health
```

### 2. Test Frontend

```bash
# Start frontend
npm run dev

# Open http://localhost:3000
# Try admin login with password from VITE_ADMIN_PASSWORD
```

### 3. Test Database Connection

The backend will automatically connect to Firestore on startup. Check logs for:
- ✅ "Server starting on port 8080"
- ❌ Any Firebase connection errors

## Troubleshooting

### Frontend can't connect to backend?

1. Check `VITE_API_BASE_URL` matches backend port
2. Ensure backend is running on the correct port
3. Check browser console for CORS errors
4. Verify Vite proxy in `vite.config.js`

### Backend can't find Firebase file?

1. Check `FIREBASE_SERVICE_ACCOUNT` path is correct
2. Use absolute path if relative doesn't work
3. Verify file exists: `ls firebase-service-account.json` (or `dir` on Windows)

### Admin login not working?

1. Ensure `VITE_ADMIN_PASSWORD` and `ADMIN_PASSWORD` match exactly
2. Restart both frontend and backend after changing `.env`
3. Check browser network tab for API calls
4. Verify `/api/admin/login` endpoint is accessible

## Production Configuration

For production, use environment variables set by your hosting platform:

**Docker:**
```bash
docker run -e PORT=8080 -e ADMIN_PASSWORD=secure_password ...
```

**Cloud Platforms:**
Set environment variables in platform dashboard (Heroku, AWS, GCP, etc.)

## Security Reminders

- ✅ `.env` is already in `.gitignore`
- ✅ `firebase-service-account.json` is already in `.gitignore`
- ⚠️ Never commit these files
- ⚠️ Use strong passwords in production
- ⚠️ Rotate credentials regularly



