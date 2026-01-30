import React from 'react';
import './TicketDetail.css';

export default function TicketDetail({ ticket, onEdit, onDelete, onUpdate }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="ticket-detail">
      <div className="detail-header">
        <div className="detail-title">
          <h2>{ticket.subject}</h2>
          <span className="detail-id">ID: {ticket.id}</span>
        </div>
        <div className="detail-actions">
          <button className="btn btn-secondary" onClick={onEdit}>
            ✎ Edit
          </button>
          <button className="btn btn-danger" onClick={onDelete}>
            🗑️ Delete
          </button>
        </div>
      </div>

      <div className="detail-info">
        <div className="info-row">
          <span className="info-label">Status:</span>
          <span className="info-value status">{ticket.status}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Priority:</span>
          <span className="info-value priority">{ticket.priority}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Created:</span>
          <span className="info-value">{formatDate(ticket.createdAt)}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Updated:</span>
          <span className="info-value">{formatDate(ticket.updatedAt)}</span>
        </div>
      </div>

      <div className="detail-section">
        <h3>Description</h3>
        <p className="description-text">{ticket.description}</p>
      </div>

      <div className="detail-section">
        <h3>Update Status</h3>
        <div className="status-buttons">
          <button
            className={`status-btn ${ticket.status === 'open' ? 'active' : ''}`}
            onClick={() => onUpdate({ status: 'open' })}
          >
            Open
          </button>
          <button
            className={`status-btn ${ticket.status === 'pending' ? 'active' : ''}`}
            onClick={() => onUpdate({ status: 'pending' })}
          >
            Pending
          </button>
          <button
            className={`status-btn ${ticket.status === 'resolved' ? 'active' : ''}`}
            onClick={() => onUpdate({ status: 'resolved' })}
          >
            Resolved
          </button>
          <button
            className={`status-btn ${ticket.status === 'closed' ? 'active' : ''}`}
            onClick={() => onUpdate({ status: 'closed' })}
          >
            Closed
          </button>
        </div>
      </div>
    </div>
  );
}
