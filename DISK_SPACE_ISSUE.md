# ⚠️ Disk Space Issue - Resolution Guide

## Problem
Go module download is failing with error: **"There is not enough space on the disk"**

## Solutions

### Option 1: Free Up Disk Space (Recommended)

1. **Check Disk Space:**
   ```powershell
   Get-PSDrive C
   ```

2. **Free Up Space:**
   - Delete temporary files
   - Empty Recycle Bin
   - Uninstall unused programs
   - Clear browser cache
   - Use Disk Cleanup tool

3. **Minimum Required:**
   - At least 2-3 GB free space needed for Go dependencies

### Option 2: Clean Go Cache

```powershell
# Refresh PATH
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
if (Test-Path "C:\Program Files\Go\bin\go.exe") {
    $env:Path += ";C:\Program Files\Go\bin"
}

# Clean Go module cache
go clean -modcache
```

### Option 3: Change Go Cache Location

If you have space on another drive:

```powershell
# Set GOPATH to different drive (e.g., D:)
$env:GOPATH = "D:\go"
$env:GOMODCACHE = "D:\go\pkg\mod"

# Then try downloading again
cd backend
go mod download
```

### Option 4: Use Minimal Dependencies

We can try to reduce dependencies, but Firebase requires many packages.

## Quick Fix Steps

1. **Free up at least 2-3 GB of disk space**
2. **Clean Go cache:**
   ```powershell
   go clean -modcache
   ```
3. **Try downloading again:**
   ```powershell
   cd backend
   go mod download
   ```

## After Freeing Space

Once you have enough space:

```powershell
# Refresh PATH
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
if (Test-Path "C:\Program Files\Go\bin\go.exe") {
    $env:Path += ";C:\Program Files\Go\bin"
}

# Navigate to backend
cd C:\Users\Varad\Workshop-Repo\backend

# Download dependencies
go mod download

# Start backend
go run main.go
```

## Current Status

- ✅ Go is installed (version 1.25.4)
- ✅ Frontend can run (npm dependencies already installed)
- ⚠️ Backend blocked by disk space issue
- ⚠️ Need 2-3 GB free space for Go dependencies

## Temporary Workaround

You can still use the frontend:
```powershell
npm run dev
```

The frontend will run, but API calls will fail until the backend starts.


