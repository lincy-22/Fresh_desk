import React from 'react';
import './ContactDetail.css';

export default function ContactDetail({ contact, onEdit, onDelete, onUpdate }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="contact-detail">
      <div className="detail-header">
        <div className="detail-title">
          <div className="contact-avatar-large">
            {contact.name
              .split(' ')
              .map((word) => word[0])
              .join('')
              .toUpperCase()}
          </div>
          <div>
            <h2>{contact.name}</h2>
            <span className="detail-id">ID: {contact.id}</span>
          </div>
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
          <span className="info-label">Email:</span>
          <span className="info-value">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </span>
        </div>
        {contact.phone && (
          <div className="info-row">
            <span className="info-label">Phone:</span>
            <span className="info-value">
              <a href={`tel:${contact.phone}`}>{contact.phone}</a>
            </span>
          </div>
        )}
        <div className="info-row">
          <span className="info-label">Created:</span>
          <span className="info-value">{formatDate(contact.createdAt)}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Updated:</span>
          <span className="info-value">{formatDate(contact.updatedAt)}</span>
        </div>
      </div>

      <div className="detail-section">
        <h3>Contact Information</h3>
        <div className="contact-methods">
          <div className="method">
            <strong>Email:</strong>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          {contact.phone && (
            <div className="method">
              <strong>Phone:</strong>
              <a href={`tel:${contact.phone}`}>{contact.phone}</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
