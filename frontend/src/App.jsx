import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Incidents from './components/Incidents';
import Resources from './components/Resources';
import Agencies from './components/Agencies';
import './App.css';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'incidents', label: 'Incidents' },
  { id: 'resources', label: 'Resources' },
  { id: 'agencies', label: 'Agencies' },
];

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const pages = {
    dashboard: <Dashboard />,
    incidents: <Incidents />,
    resources: <Resources />,
    agencies: <Agencies />,
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-brand">
          <span className="header-icon">🌍</span>
          <div>
            <h1>TerraShield</h1>
            <p>Emergency Management Platform</p>
          </div>
        </div>
        <div className="header-status">
          <span className="status-dot"></span>
          <span>System Operational</span>
        </div>
      </header>

      <div className="layout">
        <nav className="sidebar">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <main className="main-content">{pages[activePage]}</main>
      </div>
    </div>
  );
}
