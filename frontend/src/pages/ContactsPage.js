import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ContactsPage.css';
import ContactList from '../components/ContactList';
import ContactForm from '../components/ContactForm';
import ContactDetail from '../components/ContactDetail';

export default function ContactsPage({ apiBase }) {
  const [contacts, setContacts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContact, setSelectedContact] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch contacts
  const fetchContacts = async (search = '') => {
    setLoading(true);
    setError(null);
    try {
      const params = search ? { search } : {};
      const response = await axios.get(`${apiBase}/contacts`, { params });
      setContacts(response.data);
    } catch (err) {
      setError('Failed to fetch contacts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Search contacts
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      fetchContacts(query);
    } else {
      fetchContacts();
    }
  };

  // Create contact
  const handleCreateContact = async (formData) => {
    try {
      const response = await axios.post(`${apiBase}/contacts`, formData);
      setContacts([response.data, ...contacts]);
      setShowForm(false);
      setError(null);
    } catch (err) {
      setError('Failed to create contact');
      console.error(err);
    }
  };

  // Update contact
  const handleUpdateContact = async (id, formData) => {
    try {
      const response = await axios.put(`${apiBase}/contacts/${id}`, formData);
      setContacts(contacts.map((c) => (c.id === id ? response.data : c)));
      setEditingContact(null);
      setSelectedContact(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to update contact');
      console.error(err);
    }
  };

  // Delete contact
  const handleDeleteContact = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      try {
        await axios.delete(`${apiBase}/contacts/${id}`);
        setContacts(contacts.filter((c) => c.id !== id));
        setSelectedContact(null);
        setError(null);
      } catch (err) {
        setError('Failed to delete contact');
        console.error(err);
      }
    }
  };

  return (
    <div className="contacts-page">
      <div className="contacts-container">
        {/* Sidebar */}
        <aside className="contacts-sidebar">
          <div className="sidebar-header">
            <h2>Contacts</h2>
            <button
              className="btn btn-primary"
              onClick={() => {
                setShowForm(!showForm);
                setEditingContact(null);
              }}
            >
              + New Contact
            </button>
          </div>

          <div className="search-box">
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="search-input"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          {loading ? (
            <div className="loading">Loading contacts...</div>
          ) : (
            <ContactList
              contacts={contacts}
              selectedId={selectedContact?.id}
              onSelectContact={setSelectedContact}
            />
          )}
        </aside>

        {/* Main Content */}
        <main className="contacts-main">
          {showForm && (
            <ContactForm
              contact={editingContact}
              onSubmit={(data) => {
                if (editingContact) {
                  handleUpdateContact(editingContact.id, data);
                } else {
                  handleCreateContact(data);
                }
              }}
              onCancel={() => {
                setShowForm(false);
                setEditingContact(null);
              }}
            />
          )}

          {selectedContact && !showForm && (
            <ContactDetail
              contact={selectedContact}
              onEdit={() => {
                setEditingContact(selectedContact);
                setShowForm(true);
              }}
              onDelete={() => handleDeleteContact(selectedContact.id)}
              onUpdate={(data) => handleUpdateContact(selectedContact.id, data)}
            />
          )}

          {!showForm && !selectedContact && (
            <div className="empty-state">
              <p>Select a contact to view details</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
