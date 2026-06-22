import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Agencies() {
  const [agencies, setAgencies] = useState([]);

  useEffect(() => {
    axios.get('/api/agencies').then((r) => setAgencies(r.data.data)).catch(() => {});
  }, []);

  return (
    <div className="page-gap">
      <h2 className="section-title">Partner Agencies</h2>

      <div className="card">
        <div className="card-title">Agency Directory ({agencies.length} partners)</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Agency</th><th>Country</th><th>Type</th><th>Contact</th><th>Status</th><th>Responding To</th></tr>
            </thead>
            <tbody>
              {agencies.map((a) => (
                <tr key={a.id}>
                  <td style={{ fontWeight: 600 }}>{a.name}</td>
                  <td>{a.country}</td>
                  <td>{a.type}</td>
                  <td style={{ fontSize: 12 }}>{a.contact}</td>
                  <td>
                    <span className={`badge ${a.status === 'Active' ? 'badge-green' : 'badge-gray'}`}>{a.status}</span>
                  </td>
                  <td>{a.respondingTo} incident{a.respondingTo !== 1 ? 's' : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
