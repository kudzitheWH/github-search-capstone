// src/App.test.js
import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

/**
 * Snapshot test:
 *  - Renders the App and compares to stored snapshot.
 */
test('App matches snapshot', () => {
  const { asFragment } = render(<App />);
  expect(asFragment()).toMatchSnapshot();
});

/**
 * Simple unit test:
 *  - Checks that the main title is on the page.
 */
test('renders main title', () => {
  render(<App />);
  const heading = screen.getByText(/GitHub User Explorer/i);
  expect(heading).toBeInTheDocument();
});
