# Application Startup Guide

## Current Status

### ✅ Frontend
- Dependencies installed successfully
- Frontend server starting...

### ⚠️ Backend
- **Go is not installed** on your system
- Backend cannot start without Go

## Required Setup

### 1. Install Go (Required for Backend)

**Download and Install:**
1. Visit: https://go.dev/dl/
2. Download Go for Windows (latest version)
3. Run the installer
4. Restart your terminal/PowerShell

**Verify Installation:**
```powershell
go version
```

**Expected Output:**
```
go version go1.21.x windows/amd64
```

### 2. Install Backend Dependencies

Once Go is installed:
```powershell
cd backend
go mod download
```

### 3. Start the Application

**Terminal 1 - Backend:**
```powershell
cd backend
go run main.go
```

**Terminal 2 - Frontend:**
```powershell
npm run dev
```

## Quick Start Scripts

### Windows PowerShell

**Start Backend:**
```powershell
.\start-backend.ps1
```

**Start Frontend:**
```powershell
npm run dev
```

## Troubleshooting

### Issue: "go: command not found"

**Solution:** Install Go from https://go.dev/dl/

### Issue: Backend can't find Firebase file

**Solution:** The backend now automatically resolves paths. Ensure `firebase-service-account.json` is in the project root.

### Issue: Frontend can't connect to backend

**Solution:**
1. Ensure backend is running on port 8080
2. Check `VITE_API_BASE_URL` in `.env` matches backend port
3. Verify CORS is enabled in backend

### Issue: Port already in use

**Solution:**
- Backend: Change `PORT` in `.env` file
- Frontend: Change port in `vite.config.js` or use `npm run dev -- --port 3001`

## Environment Variables

Your `.env` file is configured:
- ✅ Frontend variables (VITE_*)
- ✅ Backend variables
- ✅ Firebase service account path

## Next Steps

1. **Install Go** (if not installed)
2. **Start Backend**: `cd backend && go run main.go`
3. **Start Frontend**: `npm run dev` (already running in background)
4. **Access**: http://localhost:3000

## Verification

### Check Backend Health
```powershell
curl http://localhost:8080/api/health
```

### Check Frontend
Open browser: http://localhost:3000

## Notes

- Frontend is configured to proxy API requests to backend
- Backend automatically loads `.env` file
- Firebase connection is configured
- All environment variables are set



