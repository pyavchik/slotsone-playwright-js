const { defineConfig, devices } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const BASE_URL = process.env.BASE_URL || 'https://pyavchik.space';
const hasAdminCreds = !!(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD);

const allureResultsDir = path.join(__dirname, 'allure-results');
fs.rmSync(allureResultsDir, { recursive: true, force: true });
fs.mkdirSync(allureResultsDir, { recursive: true });
fs.writeFileSync(
  path.join(allureResultsDir, 'environment.properties'),
  [
    'Browser=Chromium',
    `Base.URL=${BASE_URL}`,
    `Environment=${process.env.CI ? 'CI' : 'Local'}`,
  ].join('\n'),
);

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright'],
  ],
  use: {
    baseURL: BASE_URL,
    actionTimeout: 10_000,
    screenshot: 'on',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  expect: {
    timeout: 10_000,
  },
  projects: [
    {
      name: 'Public Site',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: '**/admin/**',
    },
    ...(hasAdminCreds ? [
      {
        name: 'Admin Setup',
        testMatch: '**/admin/admin.setup.js',
        use: { ...devices['Desktop Chrome'] },
      },
      {
        name: 'Admin Login',
        testMatch: '**/admin/login.spec.js',
        use: { ...devices['Desktop Chrome'] },
      },
      {
        name: 'Admin Panel',
        testDir: './tests/admin',
        testIgnore: ['admin.setup.js', 'login.spec.js'],
        dependencies: ['Admin Setup'],
        use: {
          ...devices['Desktop Chrome'],
          storageState: '.auth/admin.json',
        },
      },
    ] : []),
  ],
});
