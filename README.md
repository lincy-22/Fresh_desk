# FreshDesk Clone

A full-stack ticket and contact management system inspired by FreshDesk. Build with React for the frontend and Node.js/Express for the backend.

## Features

### Ticket Management
- ✅ **View Tickets** - Display all tickets with details
- ✅ **Search Tickets** - Search by subject, description, or ID
- ✅ **Create Ticket** - Add new support tickets
- ✅ **Update Ticket** - Modify ticket details and status
- ✅ **Delete Ticket** - Remove tickets
- ✅ **Status Management** - Open, Pending, Resolved, Closed
- ✅ **Priority Levels** - Low, Medium, High

### Contact Management
- ✅ **View Contacts** - Display all contacts with information
- ✅ **Search Contacts** - Search by name, email, or phone
- ✅ **Create Contact** - Add new contacts
- ✅ **Update Contact** - Modify contact details
- ✅ **Delete Contact** - Remove contacts
- ✅ **Contact Info** - Name, email, phone number

## Project Structure

```
fresh_desk/
├── backend/                 # Node.js Express API
│   ├── package.json        # Dependencies
│   └── server.js           # Main server file
├── frontend/               # React Application
│   ├── public/
│   │   └── index.html      # HTML entry point
│   └── src/
│       ├── components/     # React components
│       │   ├── TicketList.js
│       │   ├── TicketForm.js
│       │   ├── TicketDetail.js
│       │   ├── ContactList.js
│       │   ├── ContactForm.js
│       │   └── ContactDetail.js
│       ├── pages/          # Page components
│       │   ├── TicketsPage.js
│       │   └── ContactsPage.js
│       ├── App.js          # Main app component
│       └── index.js        # React entry point
└── README.md               # This file
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Tickets

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tickets` | Get all tickets (supports search query param) |
| GET | `/api/tickets/:id` | Get ticket by ID |
| POST | `/api/tickets` | Create new ticket |
| PUT | `/api/tickets/:id` | Update ticket |
| DELETE | `/api/tickets/:id` | Delete ticket |

### Contacts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contacts` | Get all contacts (supports search query param) |
| GET | `/api/contacts/:id` | Get contact by ID |
| POST | `/api/contacts` | Create new contact |
| PUT | `/api/contacts/:id` | Update contact |
| DELETE | `/api/contacts/:id` | Delete contact |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |

## Request/Response Examples

### Create Ticket
```json
POST /api/tickets
{
  "subject": "Login Issue",
  "description": "User unable to login to the system",
  "status": "open",
  "priority": "high"
}

Response:
{
  "id": "uuid",
  "subject": "Login Issue",
  "description": "User unable to login to the system",
  "status": "open",
  "priority": "high",
  "contactId": null,
  "createdAt": "2026-01-14T10:30:00.000Z",
  "updatedAt": "2026-01-14T10:30:00.000Z"
}
```

### Create Contact
```json
POST /api/contacts
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890"
}

Response:
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "createdAt": "2026-01-14T10:30:00.000Z",
  "updatedAt": "2026-01-14T10:30:00.000Z"
}
```

## Usage

1. **Access the Application**
   - Open browser and navigate to `http://localhost:3000`

2. **Manage Tickets**
   - Click on "Tickets" tab
   - Create new tickets with the "+ New Ticket" button
   - Search for specific tickets
   - Click on a ticket to view details
   - Edit or delete tickets as needed
   - Update ticket status using the status buttons

3. **Manage Contacts**
   - Click on "Contacts" tab
   - Create new contacts with the "+ New Contact" button
   - Search for specific contacts
   - Click on a contact to view details
   - Edit or delete contacts as needed

## Technologies Used

### Frontend
- React 18
- Axios (HTTP client)
- CSS3 (Styling)

### Backend
- Node.js
- Express.js
- UUID (ID generation)
- CORS (Cross-Origin Resource Sharing)
- Body-Parser (JSON parsing)

## Data Storage

The application uses **in-memory storage** for tickets and contacts. This means:
- Data is stored in RAM during the session
- All data is lost when the server restarts
- Perfect for development and testing

For production use, integrate a database like MongoDB, PostgreSQL, or MySQL.

## Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] User authentication and authorization
- [ ] Email notifications
- [ ] Ticket comments and activity logs
- [ ] File attachments
- [ ] Advanced filtering and sorting
- [ ] Admin dashboard
- [ ] Analytics and reports
- [ ] Real-time updates with WebSockets
- [ ] Export tickets and contacts to CSV

## Development

### Backend Development
```bash
# Install nodemon for auto-restart on file changes
npm install -g nodemon

# Run in development mode
nodemon server.js
```

### Frontend Development
React Scripts comes with hot reload enabled by default.

## Error Handling

The API provides meaningful error messages:
- 400: Bad Request (missing required fields)
- 404: Resource Not Found
- 500: Server Error

## CORS Configuration

The backend allows requests from any origin. For production, update CORS settings:
```javascript
app.use(cors({
  origin: 'https://yourdomain.com',
  credentials: true
}));
```

## License

MIT License - Feel free to use this project for personal and commercial purposes.

## Support

For issues or questions, please create an issue in the repository.

---

**Made with ❤️ - FreshDesk Clone**
