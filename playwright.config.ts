import { defineConfig, devices } from '@playwright/test';

const phone = { isMobile: true, hasTouch: true, deviceScaleFactor: 1 };

export default defineConfig({
  testDir: 'tests/screens',
  forbidOnly: Boolean(process.env.CI),
  fullyParallel: true,
  workers: '75%',
  reporter: 'list',
  use: { baseURL: 'http://localhost:4173', trace: 'off', locale: 'fr-FR' },
  webServer: {
    command: 'npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'small phone', use: { ...phone, viewport: { width: 360, height: 640 } } },
    { name: 'phone', use: { ...phone, viewport: { width: 390, height: 844 } } },
    { name: 'computer', use: { viewport: { width: 1280, height: 720 } } },
    // Safari's engine is only installed by the GitHub check
    ...(process.env.CI
      ? [
          {
            name: 'iphone',
            use: { ...devices['iPhone 13'], deviceScaleFactor: 1 },
            // It draws slowly there, and up to 40% more from one machine to another
            timeout: 90_000,
            expect: { timeout: 10_000 },
          },
        ]
      : []),
  ],
});
