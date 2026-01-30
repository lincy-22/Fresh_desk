import React from 'react';
import './ContactList.css';

export default function ContactList({ contacts, selectedId, onSelectContact }) {
  return (
    <div className="contact-list">
      {contacts.length === 0 ? (
        <p className="no-items">No contacts found</p>
      ) : (
        contacts.map((contact) => (
          <div
            key={contact.id}
            className={`contact-item ${selectedId === contact.id ? 'selected' : ''}`}
            onClick={() => onSelectContact(contact)}
          >
            <div className="contact-avatar">
              {contact.name
                .split(' ')
                .map((word) => word[0])
                .join('')
                .toUpperCase()}
            </div>
            <div className="contact-info">
              <h3 className="contact-name">{contact.name}</h3>
              <p className="contact-email">{contact.email}</p>
              {contact.phone && <p className="contact-phone">📱 {contact.phone}</p>}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
