const express = require('express');
const cors = require('cors');
const client = require('prom-client');

const incidentRoutes = require('./routes/incidents');
const resourceRoutes = require('./routes/resources');
const agencyRoutes = require('./routes/agencies');

const app = express();
const PORT = process.env.PORT || 5001;

// Prometheus metrics setup
const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpRequestCounter = new client.Counter({
  name: 'terrashield_http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status'],
  registers: [register],
});

app.use((req, res, next) => {
  res.on('finish', () => {
    httpRequestCounter.inc({ method: req.method, route: req.path, status: res.statusCode });
  });
  next();
});

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'TerraShield API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.use('/api/incidents', incidentRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/agencies', agencyRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'TerraShield Emergency Management API is running' });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`TerraShield API running on http://localhost:${PORT}`);
});

module.exports = app;
