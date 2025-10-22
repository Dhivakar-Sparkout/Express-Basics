// app.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const routes = require('./routes/mainRoutes');

const app = express();

// Middleware: JSON parsing
app.use(express.json());

// Serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));

// Use routes
app.use('/', routes);

app.get('/users/:id', (req, res) => {
  res.send(`User ID is ${req.params.id}`);
});

// Environment-based logging
if (process.env.NODE_ENV === 'development') {
  console.log('💻 Running in Development Mode');
} else {
  console.log('🚀 Running in Production Mode');
}

module.exports = app;
