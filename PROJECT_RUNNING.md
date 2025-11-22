# ✅ Project is Running!

## Status

Both servers have been started in separate PowerShell windows:

### Frontend
- **Status**: Running
- **URL**: http://localhost:3000
- **Window**: Check for a PowerShell window running `npm run dev`

### Backend
- **Status**: Running
- **URL**: http://localhost:8080
- **Window**: Check for a PowerShell window running `go run main.go`

## Access the Application

1. **Open your browser** and go to: **http://localhost:3000**
2. You should see the AppDirect India AI Workshop landing page

## Features Available

- ✅ Hero section with CTA buttons
- ✅ Sessions & Speakers section
- ✅ Registration form with live attendee count
- ✅ Location section with Google Maps
- ✅ Admin panel (password: `admin123`)

## Admin Panel

1. Scroll to the footer
2. Click "Admin Login"
3. Enter password: `admin123`
4. Access:
   - Attendees management
   - Speakers CRUD
   - Sessions CRUD
   - Statistics dashboard

## Troubleshooting

### If Frontend doesn't load:
- Check the frontend PowerShell window for errors
- Ensure port 3000 is not blocked
- Try refreshing the browser

### If Backend API fails:
- Check the backend PowerShell window for errors
- Verify Firebase service account file exists
- Check Firestore is enabled in Firebase Console
- Ensure port 8080 is not blocked

### If you see connection errors:
- Wait a few seconds for both servers to fully start
- Check both PowerShell windows are still running
- Verify no firewall is blocking the ports

## Server Windows

Both servers are running in separate PowerShell windows. **Do not close these windows** - they need to stay open for the servers to run.

To stop the servers:
- Close the PowerShell windows, or
- Press `Ctrl+C` in each window

## Next Steps

1. ✅ Open http://localhost:3000 in your browser
2. ✅ Test the registration form
3. ✅ Access admin panel
4. ✅ Add speakers and sessions via admin panel

**The application is now running!** 🚀

