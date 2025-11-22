# 🚀 How to Run the Project

## Quick Start

### Option 1: Using PowerShell (Current Method)

The servers are starting in background jobs. Check status:

```powershell
# Check if servers are running
netstat -ano | findstr ":3000.*LISTENING"  # Frontend
netstat -ano | findstr ":8080.*LISTENING"  # Backend

# Test backend health
Invoke-RestMethod -Uri "http://localhost:8080/api/health"
```

### Option 2: Manual Start (Recommended)

**Terminal 1 - Backend:**
```powershell
cd C:\Users\Varad\Workshop-Repo\backend
$env:FIREBASE_SERVICE_ACCOUNT = "..\firebase-service-account.json"
$env:FIRESTORE_COLLECTION_ID = "varad.borude"
$env:ADMIN_PASSWORD = "admin123"
$env:PORT = "8080"
go run main.go
```

**Terminal 2 - Frontend:**
```powershell
cd C:\Users\Varad\Workshop-Repo
npm run dev
```

## Access URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **Health Check**: http://localhost:8080/api/health

## Verification

1. **Check Frontend:**
   - Open browser: http://localhost:3000
   - Should see the workshop landing page

2. **Check Backend:**
   ```powershell
   curl http://localhost:8080/api/health
   ```
   Should return: `{"status":"ok","service":"AppDirect India AI Workshop API"}`

## Admin Access

- Click "Admin Login" in footer
- Password: `admin123`

## Troubleshooting

### Servers not starting?
- Check for port conflicts (3000, 8080)
- Verify Go is installed: `go version`
- Check Firebase service account file exists
- Review error messages in terminal

### Frontend can't connect to backend?
- Ensure backend is running first
- Check CORS settings
- Verify `VITE_API_BASE_URL` in `.env`

### Backend errors?
- Check Firebase service account path
- Verify Firestore is enabled
- Check environment variables

## Current Status

Servers are starting in background. Wait 10-20 seconds, then:
1. Open http://localhost:3000
2. Test the application!

