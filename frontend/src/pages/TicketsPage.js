import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './TicketsPage.css';
import TicketList from '../components/TicketList';
import TicketForm from '../components/TicketForm';
import TicketDetail from '../components/TicketDetail';

export default function TicketsPage({ apiBase }) {
  const [tickets, setTickets] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch tickets
  const fetchTickets = async (search = '') => {
    setLoading(true);
    setError(null);
    try {
      const params = search ? { search } : {};
      const response = await axios.get(`${apiBase}/tickets`, { params });
      setTickets(response.data);
    } catch (err) {
      setError('Failed to fetch tickets');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Search tickets
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      fetchTickets(query);
    } else {
      fetchTickets();
    }
  };

  // Create ticket
  const handleCreateTicket = async (formData) => {
    try {
      const response = await axios.post(`${apiBase}/tickets`, formData);
      setTickets([response.data, ...tickets]);
      setShowForm(false);
      setError(null);
    } catch (err) {
      setError('Failed to create ticket');
      console.error(err);
    }
  };

  // Update ticket
  const handleUpdateTicket = async (id, formData) => {
    try {
      const response = await axios.put(`${apiBase}/tickets/${id}`, formData);
      setTickets(tickets.map((t) => (t.id === id ? response.data : t)));
      setEditingTicket(null);
      setSelectedTicket(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to update ticket');
      console.error(err);
    }
  };

  // Delete ticket
  const handleDeleteTicket = async (id) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      try {
        await axios.delete(`${apiBase}/tickets/${id}`);
        setTickets(tickets.filter((t) => t.id !== id));
        setSelectedTicket(null);
        setError(null);
      } catch (err) {
        setError('Failed to delete ticket');
        console.error(err);
      }
    }
  };

  return (
    <div className="tickets-page">
      <div className="tickets-container">
        {/* Sidebar */}
        <aside className="tickets-sidebar">
          <div className="sidebar-header">
            <h2>Tickets</h2>
            <button
              className="btn btn-primary"
              onClick={() => {
                setShowForm(!showForm);
                setEditingTicket(null);
              }}
            >
              + New Ticket
            </button>
          </div>

          <div className="search-box">
            <input
              type="text"
              placeholder="Search tickets..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="search-input"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          {loading ? (
            <div className="loading">Loading tickets...</div>
          ) : (
            <TicketList
              tickets={tickets}
              selectedId={selectedTicket?.id}
              onSelectTicket={setSelectedTicket}
            />
          )}
        </aside>

        {/* Main Content */}
        <main className="tickets-main">
          {showForm && (
            <TicketForm
              ticket={editingTicket}
              onSubmit={(data) => {
                if (editingTicket) {
                  handleUpdateTicket(editingTicket.id, data);
                } else {
                  handleCreateTicket(data);
                }
              }}
              onCancel={() => {
                setShowForm(false);
                setEditingTicket(null);
              }}
            />
          )}

          {selectedTicket && !showForm && (
            <TicketDetail
              ticket={selectedTicket}
              onEdit={() => {
                setEditingTicket(selectedTicket);
                setShowForm(true);
              }}
              onDelete={() => handleDeleteTicket(selectedTicket.id)}
              onUpdate={(data) => handleUpdateTicket(selectedTicket.id, data)}
            />
          )}

          {!showForm && !selectedTicket && (
            <div className="empty-state">
              <p>Select a ticket to view details</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
