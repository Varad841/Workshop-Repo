# PowerShell script to start backend with environment variables from .env file

Write-Host "Starting AppDirect Workshop Backend..." -ForegroundColor Green

# Load environment variables from .env file
if (Test-Path ".env") {
    Write-Host "Loading environment variables from .env file..." -ForegroundColor Yellow
    Get-Content .env | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]+)=(.*)$') {
            $key = $matches[1].Trim()
            $value = $matches[2].Trim()
            # Remove quotes if present
            if ($value -match '^["\'](.*)["\']$') {
                $value = $matches[1]
            }
            [Environment]::SetEnvironmentVariable($key, $value, "Process")
            Write-Host "  Set $key" -ForegroundColor Gray
        }
    }
} else {
    Write-Host "Warning: .env file not found. Using system environment variables." -ForegroundColor Yellow
}

# Check if Firebase service account exists
$firebasePath = $env:FIREBASE_SERVICE_ACCOUNT
if (-not $firebasePath) {
    $firebasePath = "./firebase-service-account.json"
}

if (-not (Test-Path $firebasePath)) {
    Write-Host "Error: Firebase service account file not found: $firebasePath" -ForegroundColor Red
    Write-Host "Please ensure FIREBASE_SERVICE_ACCOUNT is set correctly in .env file" -ForegroundColor Red
    exit 1
}

Write-Host "Firebase service account: $firebasePath" -ForegroundColor Green

# Start the backend
Write-Host "`nStarting Go backend server..." -ForegroundColor Green
Set-Location backend
go run main.go



