import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const baseURL = process.env.BASE_URL;

if (!baseURL) {
  throw new Error('BASE_URL is missing. Configure it in .env or Jenkins.');
}

export default defineConfig({

  testDir: './tests',

  fullyParallel: false,

  workers: 1,

  retries: process.env.CI ? 1 : 0,

  timeout: 30_000,

  expect: {
    timeout: 8_000
  },

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],

  use: {

    baseURL,

    browserName: 'chromium',

    headless: !!process.env.CI,

    actionTimeout: 10_000,

    navigationTimeout: 15_000,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure'

  }

});