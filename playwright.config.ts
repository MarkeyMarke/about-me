import { defineConfig, devices } from '@playwright/test';

// Its own port, so a dev server left running on 3000 is never tested by
// mistake.
const PORT = 4173;
const isCI = Boolean(process.env.CI);

export default defineConfig({
    testDir: 'e2e',
    fullyParallel: true,
    // `test.only` is for working on one test, and would skip the rest in CI
    forbidOnly: isCI,
    // No retries: a test that only passes sometimes should be fixed
    retries: 0,
    reporter: isCI ? [['github'], ['list']] : 'list',
    // CI machines are slow at drawing pages: they have no graphics card
    expect: { timeout: 10_000 },
    use: {
        baseURL: `http://localhost:${PORT}`,
        // A recording of each failed test, to open with
        // `npx playwright show-trace <trace.zip>`
        trace: 'retain-on-failure',
    },
    // One pixel per point instead of a sharp screen's 4 or 9, which changes
    // nothing the tests look at and is much faster to draw
    projects: [
        { name: 'chromium', use: devices['Desktop Chrome'] },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'], deviceScaleFactor: 1 },
        },
        {
            name: 'iphone',
            use: { ...devices['iPhone 15'], deviceScaleFactor: 1 },
        },
    ],
    // The production build, as visitors get it, not the dev server. Vite allows
    // one preview per project; bypassing that lets the tests run while
    // `npm run preview` is open.
    webServer: {
        command: `npm run build && npx vite preview --port ${PORT} --strictPort --bypass-lock`,
        port: PORT,
        reuseExistingServer: false,
    },
});
