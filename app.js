const express = require('express');
const path = require('path');
const celestialData = require('./data/celestial-bodies.json');

const app = express();
const PORT = 3000;

// Middleware to serve static files
app.use(express.static('public'));

// Routes for HTML pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/explore', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'explore.html'));
});

// API endpoint to serve JSON data
app.get('/api/celestial-bodies', (req, res) => {
    res.json(celestialData);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Explore the universe at: http://localhost:${PORT}/explore`);
});