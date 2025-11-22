# Direct backend startup script with proper environment setup

# Refresh PATH to include Go
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
if (Test-Path "C:\Program Files\Go\bin\go.exe") {
    $env:Path += ";C:\Program Files\Go\bin"
}

# Navigate to project root
Set-Location $PSScriptRoot

# Set environment variables from .env file
if (Test-Path ".env") {
    Get-Content .env | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]+)=(.*)$') {
            $key = $matches[1].Trim()
            $value = $matches[2].Trim()
            # Remove quotes if present
            if ($value -match '^["\'](.*)["\']$') {
                $value = $matches[1]
            }
            # Only set backend variables (not VITE_*)
            if (-not $key.StartsWith("VITE_")) {
                [Environment]::SetEnvironmentVariable($key, $value, "Process")
                Write-Host "Set $key" -ForegroundColor Gray
            }
        }
    }
}

# Ensure Firebase path is correct
if (-not $env:FIREBASE_SERVICE_ACCOUNT) {
    $env:FIREBASE_SERVICE_ACCOUNT = ".\firebase-service-account.json"
}

# Verify Firebase file exists
if (-not (Test-Path $env:FIREBASE_SERVICE_ACCOUNT)) {
    # Try parent directory
    $parentPath = "..\$env:FIREBASE_SERVICE_ACCOUNT"
    if (Test-Path $parentPath) {
        $env:FIREBASE_SERVICE_ACCOUNT = $parentPath
    } else {
        Write-Host "Error: Firebase service account not found!" -ForegroundColor Red
        exit 1
    }
}

Write-Host "`nStarting AppDirect Workshop Backend..." -ForegroundColor Green
Write-Host "Firebase: $env:FIREBASE_SERVICE_ACCOUNT" -ForegroundColor Cyan
Write-Host "Port: $($env:PORT)" -ForegroundColor Cyan
Write-Host "Collection: $($env:FIRESTORE_COLLECTION_ID)`n" -ForegroundColor Cyan

# Start backend
Set-Location backend
go run main.go



