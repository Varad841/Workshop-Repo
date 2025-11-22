# 🚀 How to Run the Project

## Current Status

### ✅ Frontend
- **Status**: Running
- **URL**: http://localhost:3000
- **Port**: 3000

### ⚠️ Backend
- **Status**: Cannot start - Go not installed
- **Required**: Go programming language
- **Port**: 8080 (will start here once Go is installed)

## Quick Start (After Installing Go)

### Step 1: Install Go

1. **Download Go:**
   - Visit: https://go.dev/dl/
   - Download: `go1.21.x.windows-amd64.msi` (or latest version)

2. **Install:**
   - Run the installer
   - Accept default settings
   - **Important**: Restart PowerShell/terminal after installation

3. **Verify Installation:**
   ```powershell
   go version
   ```
   Should show: `go version go1.21.x windows/amd64`

### Step 2: Start Backend

```powershell
cd backend
go mod download
go run main.go
```

**Expected Output:**
```
Environment variables loaded from .env file
Using Firebase service account at: ../firebase-service-account.json
Server starting on port 8080
```

### Step 3: Verify Frontend (Already Running)

- Open browser: http://localhost:3000
- Frontend should be accessible

### Step 4: Test the Application

1. **Backend Health Check:**
   ```powershell
   curl http://localhost:8080/api/health
   ```
   Expected: `{"status":"ok","service":"AppDirect India AI Workshop API"}`

2. **Frontend:**
   - Open: http://localhost:3000
   - Should see the workshop landing page

3. **Admin Login:**
   - Click "Admin Login" in footer
   - Password: `admin123`

## Alternative: Using Helper Scripts

### Windows PowerShell

**Start Backend:**
```powershell
.\start-backend.ps1
```

**Start Frontend (if not running):**
```powershell
npm run dev
```

## Running Both Servers

### Terminal 1 - Backend
```powershell
cd backend
go run main.go
```

### Terminal 2 - Frontend
```powershell
npm run dev
```

## Verification Checklist

- [ ] Go installed (`go version` works)
- [ ] Backend dependencies installed (`go mod download`)
- [ ] Backend running on port 8080
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:3000
- [ ] Backend health check works
- [ ] Admin login works

## Troubleshooting

### "go: command not found"
- **Solution**: Install Go and restart PowerShell
- **Verify**: `go version` should work after restart

### Port 8080 already in use
- **Solution**: Change `PORT` in `.env` file
- Or kill the process using port 8080

### Frontend can't connect to backend
- **Solution**: Ensure backend is running first
- Check: `curl http://localhost:8080/api/health`

### Firebase connection errors
- **Solution**: 
  - Verify `firebase-service-account.json` exists
  - Check Firestore is enabled in Firebase Console
  - Verify service account permissions

## Current Configuration

### Environment Variables (.env)
```env
VITE_ADMIN_PASSWORD=admin123
VITE_API_BASE_URL=http://localhost:8080
PORT=8080
FIREBASE_SERVICE_ACCOUNT=./firebase-service-account.json
FIRESTORE_COLLECTION_ID=varad.borude
ADMIN_PASSWORD=admin123
```

### Ports
- **Frontend**: 3000 ✅ (Running)
- **Backend**: 8080 ⚠️ (Needs Go)

## Summary

**To run the complete project:**

1. ✅ Frontend is already running
2. ⚠️ Install Go from https://go.dev/dl/
3. ⚠️ Start backend: `cd backend && go run main.go`
4. ✅ Access: http://localhost:3000

**The frontend is ready! Just install Go and start the backend for full functionality.**



