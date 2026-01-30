## Quick Start Guide

### Step 1: Start the Backend Server

Open a terminal and navigate to the backend directory:

```bash
cd backend
npm install
npm start
```

You should see: `Server running on http://localhost:5000`

### Step 2: Start the Frontend Application

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm start
```

This will automatically open `http://localhost:3000` in your browser.

### Step 3: Using the Application

#### Create a Ticket
1. Click "Tickets" tab
2. Click "+ New Ticket" button
3. Fill in Subject and Description
4. Choose Status (Open, Pending, Resolved, Closed)
5. Choose Priority (Low, Medium, High)
6. Click "Create Ticket"

#### View and Edit Tickets
1. Click on any ticket in the left sidebar
2. View full details in the main panel
3. Click "Edit" to modify the ticket
4. Use status buttons to change the ticket status
5. Click "Delete" to remove the ticket

#### Search Tickets
1. Use the search box at the top of the tickets list
2. Type keyword (subject, description, or ID)
3. Results update in real-time

#### Create a Contact
1. Click "Contacts" tab
2. Click "+ New Contact" button
3. Fill in Name and Email (required)
4. Optionally add Phone number
5. Click "Create Contact"

#### Manage Contacts
1. Click on any contact in the left sidebar
2. View contact details
3. Click "Edit" to modify the contact
4. Click "Delete" to remove the contact
5. Use search to find specific contacts

## API Testing with cURL

### Test Ticket Creation
```bash
curl -X POST http://localhost:5000/api/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Test Ticket",
    "description": "This is a test ticket",
    "status": "open",
    "priority": "medium"
  }'
```

### Test Contact Creation
```bash
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+1234567890"
  }'
```

### Get All Tickets
```bash
curl http://localhost:5000/api/tickets
```

### Get All Contacts
```bash
curl http://localhost:5000/api/contacts
```

### Search Tickets
```bash
curl "http://localhost:5000/api/tickets?search=test"
```

## Troubleshooting

### "Backend Disconnected" Message
- Ensure the backend server is running on port 5000
- Check if port 5000 is not blocked by a firewall
- Verify no other application is using port 5000

### Frontend Not Loading
- Make sure you're running `npm start` from the frontend directory
- Check that port 3000 is available
- Clear browser cache if needed (Ctrl+Shift+Delete)

### CORS Errors
- Backend should have CORS enabled (already configured)
- Ensure backend is running before starting frontend

### Data Not Persisting
- Remember: Data is stored in memory only
- Data will be lost when you restart the server
- This is intentional for development - integrate a database for persistence

## Performance Tips

- Clear browser developer console warnings by fixing any console errors
- Close unused browser tabs to free up memory
- Restart the backend server if it becomes sluggish
- Use Chrome DevTools to monitor performance

## Next Steps

After getting familiar with the basic functionality:

1. **Add Database** - Replace in-memory storage with MongoDB/PostgreSQL
2. **Add Authentication** - Implement user login and registration
3. **Add Validation** - Add more robust input validation
4. **Add Notifications** - Email notifications for ticket updates
5. **Improve UI** - Add more interactive features and animations

Enjoy using the FreshDesk Clone!
