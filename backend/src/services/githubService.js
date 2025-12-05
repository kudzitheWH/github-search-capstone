// backend/src/services/githubService.js
// responsible for calling GitHub API
const axios = require('axios');

const GITHUB_BASE_URL = 'https://api.github.com';

// Search for users
async function searchUsers(query) {
  const response = await axios.get(`${GITHUB_BASE_URL}/search/users`, {
    params: { q: query },
  });
  return response.data.items; // array of users
}

// Single user profile
async function getUserProfile(username) {
  const response = await axios.get(`${GITHUB_BASE_URL}/users/${username}`);
  return response.data;
}

// User repos
async function getUserRepos(username) {
  const response = await axios.get(
    `${GITHUB_BASE_URL}/users/${username}/repos`,
    {
      params: {
        sort: 'updated',
        per_page: 10, // keep number small
      },
    }
  );
  return response.data;
}

// Repo details
async function getRepo(owner, repo) {
  const response = await axios.get(`${GITHUB_BASE_URL}/repos/${owner}/${repo}`);
  return response.data;
}

// Last 5 commits
async function getRepoCommits(owner, repo, limit = 5) {
  const response = await axios.get(
    `${GITHUB_BASE_URL}/repos/${owner}/${repo}/commits`,
    {
      params: { per_page: limit },
    }
  );
  return response.data;
}

module.exports = {
  searchUsers,
  getUserProfile,
  getUserRepos,
  getRepo,
  getRepoCommits,
};

