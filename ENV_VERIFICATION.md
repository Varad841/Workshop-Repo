# Environment Variables Verification Guide

## ✅ .env File Created Successfully

The `.env` file has been created with the following configuration:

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

## 🔧 Backend Environment Variable Loading

The backend has been enhanced to automatically load environment variables from the `.env` file:

1. **Automatic .env Loading**: The backend now reads `.env` file on startup
2. **Path Resolution**: Checks both current directory and parent directory for `.env`
3. **Firebase Path Handling**: Automatically resolves relative paths for Firebase service account
4. **Error Handling**: Provides clear error messages if files are missing

## 🚀 How to Start the Application

### Option 1: Using Helper Scripts (Recommended)

**Windows (PowerShell):**
```powershell
.\start-backend.ps1
```

**Linux/Mac:**
```bash
chmod +x start-backend.sh
./start-backend.sh
```

### Option 2: Manual Start

**Backend:**
```bash
cd backend
go run main.go
```

The backend will automatically:
- Load `.env` file from root directory
- Check for Firebase service account file
- Initialize Firestore connection
- Start on port 8080 (or PORT from env)

**Frontend:**
```bash
npm run dev
```

Vite will automatically:
- Load `VITE_*` variables from `.env`
- Proxy API requests to backend
- Start on port 3000

## ✅ Verification Steps

### 1. Verify .env File
```powershell
# Windows
Get-Content .env

# Linux/Mac
cat .env
```

### 2. Verify Firebase Service Account
```powershell
# Windows
Test-Path firebase-service-account.json

# Linux/Mac
test -f firebase-service-account.json && echo "Exists" || echo "Missing"
```

### 3. Test Backend Health
```bash
# After starting backend
curl http://localhost:8080/api/health
```

Expected response:
```json
{
  "status": "ok",
  "service": "AppDirect India AI Workshop API"
}
```

### 4. Test Admin Login
```bash
curl -X POST http://localhost:8080/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"password":"admin123"}'
```

Expected response:
```json
{
  "success": true
}
```

## 🔍 Troubleshooting

### Issue: Backend can't find .env file

**Solution:**
- Ensure `.env` is in the project root (same level as `backend/` folder)
- Backend checks both `./.env` and `../.env` automatically
- Check file permissions

### Issue: Firebase service account not found

**Solution:**
- Verify `firebase-service-account.json` exists
- Check path in `.env` file (use `./` for relative path)
- Backend automatically checks parent directory if not found

### Issue: Environment variables not loading

**Solution:**
- Restart the backend server after changing `.env`
- Check for syntax errors in `.env` (no spaces around `=`)
- Ensure no quotes around values (unless needed)

### Issue: Frontend can't connect to backend

**Solution:**
- Verify `VITE_API_BASE_URL` matches backend port
- Check backend is running: `curl http://localhost:8080/api/health`
- Check browser console for CORS errors
- Verify Vite proxy configuration

## 📝 Environment Variable Reference

### Frontend Variables (VITE_*)

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `VITE_ADMIN_PASSWORD` | Admin panel password | `admin123` | No |
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:8080` | No |

### Backend Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Server port | `8080` | No |
| `FIREBASE_SERVICE_ACCOUNT` | Path to Firebase JSON | - | **Yes** |
| `FIRESTORE_COLLECTION_ID` | Firestore collection | `workshop` | No |
| `ADMIN_PASSWORD` | Admin password | `admin123` | No |
| `STATIC_DIR` | Static files directory | `./static` | No |

## 🔐 Security Notes

- ✅ `.env` file is in `.gitignore` (won't be committed)
- ✅ `firebase-service-account.json` is in `.gitignore`
- ⚠️ Change default passwords before production
- ⚠️ Use strong passwords in production
- ⚠️ Never commit sensitive files

## ✨ What's New

1. **Automatic .env Loading**: Backend now loads `.env` automatically
2. **Path Resolution**: Smart path resolution for Firebase service account
3. **Helper Scripts**: Easy startup scripts for Windows and Linux
4. **Better Error Messages**: Clear error messages for missing files
5. **Health Check**: `/api/health` endpoint for monitoring

## 🎯 Next Steps

1. ✅ `.env` file created
2. ✅ Backend enhanced with .env loading
3. ✅ Helper scripts created
4. ⏭️ Start backend: `cd backend && go run main.go`
5. ⏭️ Start frontend: `npm run dev`
6. ⏭️ Test the application

Everything is ready to go! 🚀



