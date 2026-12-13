import React from 'react';
import { render, screen, waitFor } from '@testing-library/react-native';
import App from '../App';

test('renders QuickMart home screen', async () => {
  await render(<App />);
  await waitFor(() => {
    expect(screen.getByText('QuickMart')).toBeTruthy();
  });
});
