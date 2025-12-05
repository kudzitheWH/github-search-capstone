// backend/src/tests/githubService.test.js
const axios = require('axios');
const githubService = require('../services/githubService');

// Mock axios so we don't call the real GitHub API
jest.mock('axios');

describe('githubService', () => {
  test('searchUsers returns list of users from GitHub API', async () => {
    const fakeUsers = [{ id: 1, login: 'testuser' }];

    // What axios.get should resolve with
    axios.get.mockResolvedValueOnce({
      data: { items: fakeUsers },
    });

    const result = await githubService.searchUsers('testquery');

    // Should return the items array
    expect(result).toEqual(fakeUsers);

    // axios.get called with correct URL + params
    expect(axios.get).toHaveBeenCalledWith(
      'https://api.github.com/search/users',
      {
        params: { q: 'testquery' },
      }
    );
  });
});
