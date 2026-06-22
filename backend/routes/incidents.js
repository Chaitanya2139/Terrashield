const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

let incidents = [
  {
    id: uuidv4(),
    title: 'Earthquake - Magnitude 6.8',
    location: 'Central Turkey',
    type: 'Earthquake',
    severity: 'Critical',
    status: 'Active',
    affected: 45000,
    reportedAt: new Date('2026-06-18T04:22:00Z'),
  },
  {
    id: uuidv4(),
    title: 'Category 4 Hurricane',
    location: 'Gulf Coast, USA',
    type: 'Hurricane',
    severity: 'High',
    status: 'Active',
    affected: 120000,
    reportedAt: new Date('2026-06-19T11:00:00Z'),
  },
  {
    id: uuidv4(),
    title: 'Flash Floods',
    location: 'Bangladesh Delta Region',
    type: 'Flood',
    severity: 'High',
    status: 'Monitoring',
    affected: 80000,
    reportedAt: new Date('2026-06-20T06:15:00Z'),
  },
  {
    id: uuidv4(),
    title: 'Wildfire Outbreak',
    location: 'Northern California',
    type: 'Wildfire',
    severity: 'Medium',
    status: 'Contained',
    affected: 5000,
    reportedAt: new Date('2026-06-17T14:30:00Z'),
  },
];

router.get('/', (req, res) => {
  res.json({ success: true, count: incidents.length, data: incidents });
});

router.get('/:id', (req, res) => {
  const incident = incidents.find((i) => i.id === req.params.id);
  if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });
  res.json({ success: true, data: incident });
});

router.post('/', (req, res) => {
  const { title, location, type, severity, affected } = req.body;
  if (!title || !location || !type || !severity) {
    return res.status(400).json({ success: false, message: 'title, location, type, severity are required' });
  }
  const newIncident = {
    id: uuidv4(),
    title,
    location,
    type,
    severity,
    status: 'Active',
    affected: affected || 0,
    reportedAt: new Date(),
  };
  incidents.push(newIncident);
  res.status(201).json({ success: true, data: newIncident });
});

router.patch('/:id/status', (req, res) => {
  const incident = incidents.find((i) => i.id === req.params.id);
  if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });
  incident.status = req.body.status || incident.status;
  res.json({ success: true, data: incident });
});

module.exports = router;
