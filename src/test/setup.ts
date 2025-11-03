import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';

// Cleanup after each test case (using globals from vitest config)
afterEach(() => {
  cleanup();
});
