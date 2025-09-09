import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom'; // Import this for toBeInTheDocument
import App from './App';

test('renders CAH Game Client heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/CAH Game Client/i);
  expect(headingElement).toBeInTheDocument();
});