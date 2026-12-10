import React from 'react';
import { afterEach, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

afterEach(cleanup);

it('adds and removes a ninja', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText('Name:'), 'Test');
  await user.type(screen.getByLabelText('Age:'), '25');
  await user.type(screen.getByLabelText('Belt:'), 'blue');
  await user.click(screen.getByRole('button', { name: 'Submit' }));
  expect(screen.getByText('Name: Test')).toBeTruthy();
  await user.click(screen.getAllByRole('button', { name: 'Delete ninja' }).at(-1));
  expect(screen.queryByText('Name: Test')).toBeNull();
});
