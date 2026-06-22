import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TYPES = ['Earthquake', 'Hurricane', 'Flood', 'Wildfire', 'Tsunami', 'Landslide', 'Other'];
const SEVERITIES = ['Critical', 'High', 'Medium', 'Low'];

export default function Incidents() {
  const [incidents, setIncidents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', location: '', type: 'Earthquake', severity: 'High', affected: '' });
  const [msg, setMsg] = useState('');

  const load = () => axios.get('/api/incidents').then((r) => setIncidents(r.data.data)).catch(() => {});

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/incidents', { ...form, affected: Number(form.affected) });
      setMsg('Incident reported successfully!');
      setForm({ title: '', location: '', type: 'Earthquake', severity: 'High', affected: '' });
      setShowForm(false);
      load();
    } catch {
      setMsg('Failed to report incident.');
    }
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <div className="page-gap">
      <div className="section-header">
        <h2 className="section-title">Incident Management</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Report Incident'}
        </button>
      </div>

      {msg && <div style={{ background: '#052e16', color: '#4ade80', padding: '10px 16px', borderRadius: 8 }}>{msg}</div>}

      {showForm && (
        <div className="card">
          <div className="card-title">Report New Incident</div>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Incident Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Earthquake 6.5 magnitude" required />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City, Country" required />
              </div>
              <div className="form-group">
                <label>Disaster Type</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Severity</label>
                <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })}>
                  {SEVERITIES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>People Affected (estimate)</label>
                <input type="number" value={form.affected} onChange={(e) => setForm({ ...form, affected: e.target.value })} placeholder="0" />
              </div>
            </div>
            <button type="submit" className="btn-primary">Submit Report</button>
          </form>
        </div>
      )}

      <div className="card">
        <div className="card-title">All Incidents ({incidents.length})</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th><th>Type</th><th>Location</th><th>Severity</th><th>Status</th><th>Affected</th><th>Reported</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((inc) => (
                <tr key={inc.id}>
                  <td>{inc.title}</td>
                  <td>{inc.type}</td>
                  <td>{inc.location}</td>
                  <td><span className={`badge ${sb(inc.severity)}`}>{inc.severity}</span></td>
                  <td><span className={`badge ${stb(inc.status)}`}>{inc.status}</span></td>
                  <td>{inc.affected?.toLocaleString()}</td>
                  <td style={{ fontSize: 11, color: '#64748b' }}>{new Date(inc.reportedAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const sb = (s) => ({ Critical:'badge-red', High:'badge-orange', Medium:'badge-yellow', Low:'badge-green' }[s]||'badge-gray');
const stb = (s) => ({ Active:'badge-red', Monitoring:'badge-yellow', Contained:'badge-green', Resolved:'badge-blue' }[s]||'badge-gray');
