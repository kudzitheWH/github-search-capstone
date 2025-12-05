// backend/src/controllers/githubController.js
// handles requests for GitHub data
const githubService = require('../services/githubService');

// GET /api/users?query=...
async function searchUsers(req, res) {
  const query = req.query.query;
// basic validation: check if query parameter is present
  if (!query) {
    return res.status(400).json({ message: 'Query parameter is required' });
  }

  try {
    const users = await githubService.searchUsers(query);
    res.json({ users });
  } catch (err) {
    console.error('Error searching users:', err.message);
    res.status(500).json({ message: 'Failed to search GitHub users' });
  }
}

// GET /api/users/:username
// fetch user profile and repos concurrently
async function getUserDetails(req, res) {
  const { username } = req.params;

  try {
    const [user, repos] = await Promise.all([
      githubService.getUserProfile(username),
      githubService.getUserRepos(username),
    ]);

    res.json({ user, repos });
  } catch (err) {
    console.error('Error getting user details:', err.message);
    res.status(500).json({ message: 'Failed to get user details' });
  }
}

// GET /api/repos/:owner/:repo
// fetch repo details and last 5 commits concurrently
async function getRepoDetails(req, res) {
  const { owner, repo } = req.params;

  try {
    const [repoData, commits] = await Promise.all([
      githubService.getRepo(owner, repo),
      githubService.getRepoCommits(owner, repo, 5),
    ]);

    res.json({
      repo: repoData,
      commits,
    });
  } catch (err) {
    console.error('Error getting repo details:', err.message);
    res.status(500).json({ message: 'Failed to get repo details' });
  }
}

module.exports = {
  searchUsers,
  getUserDetails,
  getRepoDetails,
};
