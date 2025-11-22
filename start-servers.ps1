# Start both frontend and backend servers
# Run this script to start the application

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Starting AppDirect Workshop" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Refresh PATH
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
if (Test-Path "C:\Program Files\Go\bin\go.exe") {
    $env:Path += ";C:\Program Files\Go\bin"
}

# Set environment variables
$env:FIREBASE_SERVICE_ACCOUNT = ".\firebase-service-account.json"
$env:FIRESTORE_COLLECTION_ID = "varad.borude"
$env:ADMIN_PASSWORD = "admin123"
$env:PORT = "8080"

# Start Backend in new window
Write-Host "Starting Backend Server..." -ForegroundColor Yellow
$backendScript = @"
cd '$PSScriptRoot\backend'
`$env:FIREBASE_SERVICE_ACCOUNT = '..\firebase-service-account.json'
`$env:FIRESTORE_COLLECTION_ID = 'varad.borude'
`$env:ADMIN_PASSWORD = 'admin123'
`$env:PORT = '8080'
`$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
if (Test-Path 'C:\Program Files\Go\bin\go.exe') { `$env:Path += ';C:\Program Files\Go\bin' }
Write-Host 'Backend Server Starting...' -ForegroundColor Green
go run main.go
"@

Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendScript
Start-Sleep -Seconds 2

# Start Frontend in new window
Write-Host "Starting Frontend Server..." -ForegroundColor Yellow
$frontendScript = @"
cd '$PSScriptRoot'
Write-Host 'Frontend Server Starting...' -ForegroundColor Green
npm run dev
"@

Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendScript

Write-Host ""
Write-Host "✅ Both servers are starting in separate windows!" -ForegroundColor Green
Write-Host ""
Write-Host "Wait 10-20 seconds, then:" -ForegroundColor Cyan
Write-Host "  🌐 Open: http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "Backend: http://localhost:8080" -ForegroundColor Gray
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Gray
Write-Host ""
Write-Host "Press any key to exit this window (servers will keep running)..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

