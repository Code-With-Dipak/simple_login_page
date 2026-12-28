import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 4,
  timeout: 30_000,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3200', trace: 'retain-on-failure' },
  webServer: { command: 'pnpm dev', url: 'http://localhost:3200', reuseExistingServer: true },
});
