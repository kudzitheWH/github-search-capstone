// backend/src/tests/githubController.test.js
const request = require('supertest');
const app = require('../app');

// Mock the service used by the controller
jest.mock('../services/githubService', () => ({
  searchUsers: jest.fn(),
  getUserProfile: jest.fn(),
  getUserRepos: jest.fn(),
  getRepo: jest.fn(),
  getRepoCommits: jest.fn(),
}));

const githubService = require('../services/githubService');

describe('GitHub controller / routes', () => {
  test('GET /api/users without query returns 400', async () => {
    const response = await request(app).get('/api/users');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: 'Query parameter is required' });
  });

  test('GET /api/users with query returns users from service', async () => {
    const fakeUsers = [{ id: 1, login: 'testuser' }];

    githubService.searchUsers.mockResolvedValueOnce(fakeUsers);

    const response = await request(app).get('/api/users?query=test');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ users: fakeUsers });
    expect(githubService.searchUsers).toHaveBeenCalledWith('test');
  });
});
