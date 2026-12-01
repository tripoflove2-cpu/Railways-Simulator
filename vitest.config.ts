import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@railways/contracts': path.resolve(__dirname, 'packages/contracts/src/index.ts'),
      '@railways/domain': path.resolve(__dirname, 'packages/domain/src/index.ts'),
      '@railways/validation': path.resolve(__dirname, 'packages/validation/src/index.ts'),
      '@railways/config': path.resolve(__dirname, 'packages/config/src/index.ts'),
    },
  },
  test: {
    globals: false,
    environment: 'node',
    include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'],
    testTimeout: 20000,
    hookTimeout: 20000,
  },
});
