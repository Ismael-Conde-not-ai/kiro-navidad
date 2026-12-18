import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  cleanup();
  // Restore storage mocks before clearing, so a mocked getter cannot throw here.
  vi.restoreAllMocks();
  window.localStorage.clear();
});
