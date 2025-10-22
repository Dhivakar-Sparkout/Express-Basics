// routes/mainRoutes.js
const express = require('express');
const router = express.Router();
const path = require('path');

// Home route
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// About route
router.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/about.html'));
});

// API route example
router.get('/api', (req, res) => {
  res.json({
    app: process.env.APP_NAME,
    environment: process.env.NODE_ENV,
    message: 'Welcome to the Express API!',
  });
});

module.exports = router;
