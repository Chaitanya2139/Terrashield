import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    axios.get('/api/resources').then((r) => setResources(r.data.data)).catch(() => {});
    axios.get('/api/resources/summary').then((r) => setSummary(r.data.data)).catch(() => {});
  }, []);

  return (
    <div className="page-gap">
      <h2 className="section-title">Resource Management</h2>

      {summary && (
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-label">Total Resources</div><div className="stat-value color-blue">{summary.total}</div></div>
          <div className="stat-card"><div className="stat-label">Deployed</div><div className="stat-value color-red">{summary.deployed}</div></div>
          <div className="stat-card"><div className="stat-label">Available</div><div className="stat-value color-green">{summary.available}</div></div>
          <div className="stat-card"><div className="stat-label">In Transit</div><div className="stat-value color-yellow">{summary.inTransit}</div></div>
        </div>
      )}

      <div className="card">
        <div className="card-title">Resource Inventory</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Resource</th><th>Type</th><th>Count</th><th>Status</th><th>Location</th></tr>
            </thead>
            <tbody>
              {resources.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{r.type}</td>
                  <td>{r.count.toLocaleString()}</td>
                  <td>
                    <span className={`badge ${
                      r.status === 'Deployed' ? 'badge-red' :
                      r.status === 'Available' ? 'badge-green' : 'badge-yellow'
                    }`}>{r.status}</span>
                  </td>
                  <td>{r.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
