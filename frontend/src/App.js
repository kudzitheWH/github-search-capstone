// src/App.js
import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
} from 'react-router-dom';
import './App.css';

/**
 * SearchUsersPage
 *  - "Home" screen
 *  - Lets you search for GitHub users via backend: /api/users?query=...
 */
function SearchUsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle form submission
  const handleSearch = async (event) => {
    event.preventDefault(); // stop page refresh

    if (!searchTerm.trim()) {
      return; // ignore empty searches
    }

    setLoading(true);
    setError('');
    setUsers([]);

    try {
      // Important: this goes to Express via CRA proxy
      const response = await fetch(
        `/api/users?query=${encodeURIComponent(searchTerm)}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }

      const data = await response.json();
      // Backend returns { users: [...] }
      setUsers(data.users || []);
    } catch (err) {
      setError(err.message || 'Something went wrong while searching users');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>GitHub User Explorer</h1>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search GitHub username..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading users...</p>}
      {error && <p className="error-text">{error}</p>}

      <ul className="user-list">
        {users.map((user) => (
          <li key={user.id} className="user-item">
            {/* Internal link inside our app */}
            <Link to={`/user/${user.login}`}>{user.login}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * UserPage
 *  - Route: /user/:username
 *  - Calls /api/users/:username on backend
 *  - Shows user details and a list of repos
 */
function UserPage() {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserDetails = async () => {
      setLoading(true);
      setError('');
      setUser(null);
      setRepos([]);

      try {
        const res = await fetch(`/api/users/${username}`);

        if (!res.ok) {
          throw new Error('Failed to fetch user details');
        }

        // Backend returns { user: {...}, repos: [...] }
        const data = await res.json();
        setUser(data.user);
        setRepos(data.repos || []);
      } catch (err) {
        setError(err.message || 'Something went wrong loading user details');
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [username]);

  return (
    <div className="page">
      <Link to="/">&larr; Back</Link>{' '}
      {/* Link back to search page */}
      <h1>User Details</h1>

      {loading && <p>Loading user details...</p>}
      {error && <p className="error-text">{error}</p>}

      {user && (
        <div className="user-details">
          <img
            src={user.avatar_url}
            alt={user.login}
            className="avatar"
            width="120"
            height="120"
          />
          <h2>{user.name || user.login}</h2>
          <p>@{user.login}</p>
          {user.bio && <p>{user.bio}</p>}

          <p>
            Followers: <strong>{user.followers}</strong> | Following:{' '}
            <strong>{user.following}</strong>
          </p>
          {user.location && <p>Location: {user.location}</p>}

          {/* External GitHub profile link */}
          <p>
            <a
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
              className="external-link"
            >
              View profile on GitHub
            </a>
          </p>
        </div>
      )}

      {/* Repo list */}
      {repos.length > 0 && (
        <div className="repo-section">
          <h2>Repositories</h2>
          <ul className="repo-list">
            {repos.map((repo) => (
              <li key={repo.id} className="repo-item">
                <h3>{repo.name}</h3>
                {repo.description && <p>{repo.description}</p>}
                <p>
                  Created: {new Date(repo.created_at).toLocaleDateString()}
                  <br />
                  Last updated: {new Date(repo.updated_at).toLocaleDateString()}
                </p>

                {/* External link to repo on GitHub */}
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="external-link"
                >
                  Open on GitHub
                </a>

                {/* Internal link for more details */}
                <div>
                  <Link to={`/user/${username}/repo/${repo.name}`}>
                    View repo details
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!loading && !error && user && repos.length === 0 && (
        <p>This user has no public repositories.</p>
      )}
    </div>
  );
}

/**
 * RepoPage
 *  - Route: /user/:username/repo/:repoName
 *  - Calls /api/repos/:username/:repoName on backend
 * - Shows repo details and last 5 commit messages
 */
function RepoPage() {
  const { username, repoName } = useParams();
  const [repo, setRepo] = useState(null);
  const [commits, setCommits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRepoDetails = async () => {
      setLoading(true);
      setError('');
      setRepo(null);
      setCommits([]);

      try {
        // Talk to Express backend
        const res = await fetch(`/api/repos/${username}/${repoName}`);

        if (!res.ok) {
          throw new Error('Failed to fetch repository details');
        }

        // Backend returns: { repo: {...}, commits: [...] }
        const data = await res.json();
        setRepo(data.repo);
        setCommits(data.commits || []);
      } catch (err) {
        setError(err.message || 'Something went wrong loading repository');
      } finally {
        setLoading(false);
      }
    };

    fetchRepoDetails();
  }, [username, repoName]);

  // Helper to format dates safely
  const formatDate = (value) => {
    if (!value) return 'Unknown';
    return new Date(value).toLocaleDateString();
  };

  // Get last commit date from commits if available
  const lastCommitDate =
    commits.length > 0
      ? formatDate(commits[0].commit && commits[0].commit.author.date)
      : 'No commits found';

  return (
    <div className="page">
      <Link to={`/user/${username}`}>&larr; Back to user</Link>
      <h1>Repository Details</h1>

      {loading && <p>Loading repository...</p>}
      {error && <p className="error-text">{error}</p>}

      {repo && (
        <div className="repo-details-card">
          <h2>{repo.name}</h2>
          {repo.description && <p>{repo.description}</p>}

          <p>
            <strong>Created:</strong> {formatDate(repo.created_at)}
          </p>
          <p>
            <strong>Last commit:</strong> {lastCommitDate}
          </p>

          {/* External GitHub link */}
          <p>
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="external-link"
            >
              Open repo on GitHub
            </a>
          </p>
        </div>
      )}

      {/* Last 5 commit messages */}
      {commits.length > 0 && (
        <div className="commit-section">
          <h2>Last 5 commits</h2>
          <ul className="commit-list">
            {commits.map((commitObj) => {
              const message =
                commitObj.commit && commitObj.commit.message
                  ? commitObj.commit.message
                  : 'No message';
              const date =
                commitObj.commit && commitObj.commit.author
                  ? formatDate(commitObj.commit.author.date)
                  : 'Unknown date';

              return (
                <li key={commitObj.sha} className="commit-item">
                  <p className="commit-message">{message}</p>
                  <p className="commit-meta">
                    <small>Committed on: {date}</small>
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {!loading && !error && repo && commits.length === 0 && (
        <p>No commits available for this repository.</p>
      )}
    </div>
  );
}

// Main App component with routing
function App() {
  return (
    <Router>
      <Routes>
        {/* "Home" route */}
        <Route path="/" element={<SearchUsersPage />} />
        {/* User details */}
        <Route path="/user/:username" element={<UserPage />} />
        {/* Repo details */}
        <Route path="/user/:username/repo/:repoName" element={<RepoPage />} />
      </Routes>
    </Router>
  );
}

export default App;
