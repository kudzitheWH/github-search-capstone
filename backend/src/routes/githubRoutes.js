// backend/src/routes/githubRoutes.js
// defines /api routes for Github Explorer app
const express = require('express');
const {
  searchUsers,
  getUserDetails,
  getRepoDetails,
} = require('../controllers/githubController');

const router = express.Router();

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Search GitHub users
router.get('/users', searchUsers);

// User profile + repos
router.get('/users/:username', getUserDetails);

// Repo details + last 5 commits
router.get('/repos/:owner/:repo', getRepoDetails);

module.exports = router;
