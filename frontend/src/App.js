import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import TicketsPage from './pages/TicketsPage';
import ContactsPage from './pages/ContactsPage';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [currentPage, setCurrentPage] = useState('tickets');
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    // Check if backend is running
    axios
      .get(`${API_BASE_URL}/health`)
      .then(() => setIsOnline(true))
      .catch(() => setIsOnline(false));
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>FreshDesk Clone</h1>
          <div className="status-indicator">
            <span className={`status ${isOnline ? 'online' : 'offline'}`}></span>
            {isOnline ? 'Backend Connected' : 'Backend Disconnected'}
          </div>
        </div>
        <nav className="main-nav">
          <button
            className={`nav-btn ${currentPage === 'tickets' ? 'active' : ''}`}
            onClick={() => setCurrentPage('tickets')}
          >
            📋 Tickets
          </button>
          <button
            className={`nav-btn ${currentPage === 'contacts' ? 'active' : ''}`}
            onClick={() => setCurrentPage('contacts')}
          >
            👥 Contacts
          </button>
        </nav>
      </header>

      <main className="app-main">
        {currentPage === 'tickets' && <TicketsPage apiBase={API_BASE_URL} />}
        {currentPage === 'contacts' && <ContactsPage apiBase={API_BASE_URL} />}
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 FreshDesk Clone. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
