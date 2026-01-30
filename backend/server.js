const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data storage
let tickets = [];
let contacts = [];

// ==================== TICKETS ROUTES ====================

// GET all tickets with optional search
app.get('/api/tickets', (req, res) => {
  const { search } = req.query;
  let filteredTickets = tickets;

  if (search) {
    filteredTickets = tickets.filter(
      (ticket) =>
        ticket.subject.toLowerCase().includes(search.toLowerCase()) ||
        ticket.description.toLowerCase().includes(search.toLowerCase()) ||
        ticket.id.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(filteredTickets);
});

// GET single ticket by ID
app.get('/api/tickets/:id', (req, res) => {
  const ticket = tickets.find((t) => t.id === req.params.id);
  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found' });
  }
  res.json(ticket);
});

// POST create new ticket
app.post('/api/tickets', (req, res) => {
  const { subject, description, status, priority, contactId } = req.body;

  if (!subject || !description) {
    return res.status(400).json({ error: 'Subject and description are required' });
  }

  const newTicket = {
    id: uuidv4(),
    subject,
    description,
    status: status || 'open',
    priority: priority || 'medium',
    contactId: contactId || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  tickets.push(newTicket);
  res.status(201).json(newTicket);
});

// PUT update ticket
app.put('/api/tickets/:id', (req, res) => {
  const ticket = tickets.find((t) => t.id === req.params.id);
  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found' });
  }

  const { subject, description, status, priority, contactId } = req.body;

  if (subject) ticket.subject = subject;
  if (description) ticket.description = description;
  if (status) ticket.status = status;
  if (priority) ticket.priority = priority;
  if (contactId !== undefined) ticket.contactId = contactId;
  ticket.updatedAt = new Date().toISOString();

  res.json(ticket);
});

// DELETE ticket
app.delete('/api/tickets/:id', (req, res) => {
  const index = tickets.findIndex((t) => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Ticket not found' });
  }

  const deletedTicket = tickets.splice(index, 1);
  res.json({ message: 'Ticket deleted successfully', ticket: deletedTicket[0] });
});

// ==================== CONTACTS ROUTES ====================

// GET all contacts with optional search
app.get('/api/contacts', (req, res) => {
  const { search } = req.query;
  let filteredContacts = contacts;

  if (search) {
    filteredContacts = contacts.filter(
      (contact) =>
        contact.name.toLowerCase().includes(search.toLowerCase()) ||
        contact.email.toLowerCase().includes(search.toLowerCase()) ||
        contact.phone.includes(search) ||
        contact.id.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(filteredContacts);
});

// GET single contact by ID
app.get('/api/contacts/:id', (req, res) => {
  const contact = contacts.find((c) => c.id === req.params.id);
  if (!contact) {
    return res.status(404).json({ error: 'Contact not found' });
  }
  res.json(contact);
});

// POST create new contact
app.post('/api/contacts', (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const newContact = {
    id: uuidv4(),
    name,
    email,
    phone: phone || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  contacts.push(newContact);
  res.status(201).json(newContact);
});

// PUT update contact
app.put('/api/contacts/:id', (req, res) => {
  const contact = contacts.find((c) => c.id === req.params.id);
  if (!contact) {
    return res.status(404).json({ error: 'Contact not found' });
  }

  const { name, email, phone } = req.body;

  if (name) contact.name = name;
  if (email) contact.email = email;
  if (phone !== undefined) contact.phone = phone;
  contact.updatedAt = new Date().toISOString();

  res.json(contact);
});

// DELETE contact
app.delete('/api/contacts/:id', (req, res) => {
  const index = contacts.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Contact not found' });
  }

  const deletedContact = contacts.splice(index, 1);
  res.json({ message: 'Contact deleted successfully', contact: deletedContact[0] });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.send("server is running");
});
