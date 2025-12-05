// backend/src/app.js
// main Express app setup
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const githubRoutes = require('./routes/githubRoutes');

const app = express();
// add basic security middleware
app.use(helmet());

// allow requests from React dev server
app.use(cors());

// parse JSON request bodies
app.use(express.json());

// mount GitHub API routes at /api
app.use('/api', githubRoutes);

module.exports = app;
