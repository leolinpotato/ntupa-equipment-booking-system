import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App';

vi.mock('./api', () => ({
  default: { get: vi.fn().mockResolvedValue({ data: [] }) },
}));

beforeEach(() => {
  vi.stubGlobal('matchMedia', vi.fn(() => ({
    matches: false,
    addListener() {},
    removeListener() {},
  })));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test('opens the booking form from the home page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Borrow Information' })).toBeTruthy();
  expect(window.location.pathname).toBe('/borrow');
});
