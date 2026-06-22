const express = require('express');
const router = express.Router();

const agencies = [
  { id: 1, name: 'FEMA', country: 'USA', type: 'Government', contact: 'ops@fema.gov', status: 'Active', respondingTo: 2 },
  { id: 2, name: 'AFAD', country: 'Turkey', type: 'Government', contact: 'ops@afad.gov.tr', status: 'Active', respondingTo: 1 },
  { id: 3, name: 'Red Cross International', country: 'Global', type: 'NGO', contact: 'emergency@icrc.org', status: 'Active', respondingTo: 3 },
  { id: 4, name: 'UNDAC', country: 'Global', type: 'UN Agency', contact: 'undac@un.org', status: 'Active', respondingTo: 3 },
  { id: 5, name: 'Doctors Without Borders', country: 'Global', type: 'NGO', contact: 'ops@msf.org', status: 'Active', respondingTo: 2 },
  { id: 6, name: 'NDRF India', country: 'India', type: 'Government', contact: 'ndrf@nic.in', status: 'Standby', respondingTo: 0 },
];

router.get('/', (req, res) => {
  res.json({ success: true, count: agencies.length, data: agencies });
});

module.exports = router;
