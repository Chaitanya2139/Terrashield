const express = require('express');
const router = express.Router();

const resources = [
  { id: 1, name: 'Search & Rescue Team Alpha', type: 'Rescue Team', count: 45, status: 'Deployed', location: 'Central Turkey' },
  { id: 2, name: 'Medical Field Hospital Unit 3', type: 'Medical', count: 120, status: 'Deployed', location: 'Gulf Coast, USA' },
  { id: 3, name: 'Emergency Food Supplies', type: 'Supplies', count: 50000, status: 'In Transit', location: 'Bangladesh' },
  { id: 4, name: 'Helicopter Fleet Bravo', type: 'Air Support', count: 8, status: 'Available', location: 'Base Camp Nevada' },
  { id: 5, name: 'Water Purification Units', type: 'Equipment', count: 30, status: 'Available', location: 'Warehouse Mumbai' },
  { id: 6, name: 'Emergency Shelter Kits', type: 'Supplies', count: 10000, status: 'Deployed', location: 'Bangladesh' },
  { id: 7, name: 'Fire Suppression Aircraft', type: 'Air Support', count: 4, status: 'Deployed', location: 'Northern California' },
];

router.get('/', (req, res) => {
  res.json({ success: true, count: resources.length, data: resources });
});

router.get('/summary', (req, res) => {
  const summary = {
    total: resources.length,
    deployed: resources.filter((r) => r.status === 'Deployed').length,
    available: resources.filter((r) => r.status === 'Available').length,
    inTransit: resources.filter((r) => r.status === 'In Transit').length,
  };
  res.json({ success: true, data: summary });
});

module.exports = router;
