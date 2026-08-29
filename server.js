const express = require('express');
const cors = require('cors');
const path = require('path');

const quizRoutes = require('./routes/quiz');
const resourceRoutes = require('./routes/resources');
const resumeRoutes = require('./routes/resume');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/quiz', quizRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/resume', resumeRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'placeprep-ai-backend' });
});

// Serve the static frontend (the files one level up) so the whole app
// can also be run from this single server during local development.
const frontendDir = path.join(__dirname, '..');
app.use(express.static(frontendDir));

app.listen(PORT, () => {
  console.log(`PlacePrep AI backend running at http://localhost:${PORT}`);
});
