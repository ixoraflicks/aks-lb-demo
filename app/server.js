const express = require('express');
const os = require('os');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'AKS Load Balancer & Autoscaling Demo',
    podName: os.hostname(),
    timestamp: new Date().toISOString()
  });
});

// CPU-intensive endpoint for load testing HPA
app.get('/stress', (req, res) => {
  const durationMs = parseInt(req.query.ms) || 500;
  const end = Date.now() + durationMs;
  while (Date.now() < end) {
    Math.sqrt(Math.random() * 10000);
  }
  res.json({
    status: 'CPU load completed',
    podName: os.hostname(),
    durationMs
  });
});

app.get('/healthz', (req, res) => res.status(200).send('OK'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in pod ${os.hostname()}`);
});