import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [incidents, setIncidents] = useState([]);
  const [resources, setResources] = useState(null);
  const [health, setHealth] = useState(null);

  useEffect(() => {
    axios.get('/api/incidents').then((r) => setIncidents(r.data.data)).catch(() => {});
    axios.get('/api/resources/summary').then((r) => setResources(r.data.data)).catch(() => {});
    axios.get('/api/health').then((r) => setHealth(r.data)).catch(() => {});
  }, []);

  const critical = incidents.filter((i) => i.severity === 'Critical').length;
  const active = incidents.filter((i) => i.status === 'Active').length;
  const totalAffected = incidents.reduce((sum, i) => sum + (i.affected || 0), 0);

  return (
    <div className="page-gap">
      <div className="section-header">
        <h2 className="section-title">Operations Dashboard</h2>
        {health && (
          <span style={{ fontSize: 12, color: '#4ade80' }}>
            API: {health.status} | Uptime: {Math.floor(health.uptime)}s
          </span>
        )}
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Active Incidents</div>
          <div className="stat-value color-red">{active}</div>
          <div className="stat-sub">Requiring immediate response</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Critical Alerts</div>
          <div className="stat-value color-orange">{critical}</div>
          <div className="stat-sub">Highest priority</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">People Affected</div>
          <div className="stat-value color-yellow">{totalAffected.toLocaleString()}</div>
          <div className="stat-sub">Across all incidents</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Resources Deployed</div>
          <div className="stat-value color-blue">{resources?.deployed ?? '—'}</div>
          <div className="stat-sub">{resources?.available ?? 0} available</div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Recent Incidents</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Incident</th>
                <th>Type</th>
                <th>Location</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Affected</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((inc) => (
                <tr key={inc.id}>
                  <td>{inc.title}</td>
                  <td>{inc.type}</td>
                  <td>{inc.location}</td>
                  <td>
                    <span className={`badge ${severityBadge(inc.severity)}`}>{inc.severity}</span>
                  </td>
                  <td>
                    <span className={`badge ${statusBadge(inc.status)}`}>{inc.status}</span>
                  </td>
                  <td>{inc.affected?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function severityBadge(s) {
  return { Critical: 'badge-red', High: 'badge-orange', Medium: 'badge-yellow', Low: 'badge-green' }[s] || 'badge-gray';
}
function statusBadge(s) {
  return { Active: 'badge-red', Monitoring: 'badge-yellow', Contained: 'badge-green', Resolved: 'badge-blue' }[s] || 'badge-gray';
}
