import React from 'react';
import './TicketList.css';

export default function TicketList({ tickets, selectedId, onSelectTicket }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ef4444';
      case 'medium':
        return '#f59e0b';
      case 'low':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return '#667eea';
      case 'pending':
        return '#f59e0b';
      case 'resolved':
        return '#10b981';
      case 'closed':
        return '#6b7280';
      default:
        return '#6b7280';
    }
  };

  return (
    <div className="ticket-list">
      {tickets.length === 0 ? (
        <p className="no-items">No tickets found</p>
      ) : (
        tickets.map((ticket) => (
          <div
            key={ticket.id}
            className={`ticket-item ${selectedId === ticket.id ? 'selected' : ''}`}
            onClick={() => onSelectTicket(ticket)}
          >
            <div className="ticket-header">
              <h3 className="ticket-subject">{ticket.subject}</h3>
              <span className="status-badge" style={{ backgroundColor: getStatusColor(ticket.status) }}>
                {ticket.status}
              </span>
            </div>
            <p className="ticket-description">{ticket.description.substring(0, 50)}...</p>
            <div className="ticket-footer">
              <span className="priority-badge" style={{ backgroundColor: getPriorityColor(ticket.priority) }}>
                {ticket.priority}
              </span>
              <span className="ticket-id">ID: {ticket.id.substring(0, 8)}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
