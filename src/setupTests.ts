// jest-dom adds custom matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/vitest';

// No test reaches the network. Tests that need an answer stub fetch again.
beforeEach(() => {
    vi.stubGlobal(
        'fetch',
        vi.fn().mockRejectedValue(new Error('No network in tests')),
    );
});
