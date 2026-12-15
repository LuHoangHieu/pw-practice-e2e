import { defineConfig, devices, type ReporterDescription } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const isCI = !!process.env.CI;
const isGitHubActions = !!process.env.GITHUB_ACTIONS;
const isSharded = process.env.PLAYWRIGHT_SHARDED === 'true';
const baseURL = process.env.BASE_URL || 'http://localhost:4200';

const ciReporters: ReporterDescription[] = [
  ...(isSharded
    ? [['blob'] as const]
    : [
        ['html', { open: 'never' }] as const,
        ['junit', { outputFile: 'test-results/junit.xml' }] as const,
      ]),
  ...(isGitHubActions ? [['github'] as const] : []),
];

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,
  reporter: isCI ? ciReporters : [['html', { open: 'never' }], ['list']],
  use: {
    baseURL,
    trace: isCI ? 'on-first-retry' : 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: isCI ? 'on-first-retry' : 'off',
    navigationTimeout: 30_000,
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Default to bundled Chromium so every clone works out of the box; set PLAYWRIGHT_CHANNEL=chrome locally if needed.
        channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
      },
    },
  ],
});
