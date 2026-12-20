// jest-dom adds custom matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/vitest';

// No test reaches the network. Tests that need an answer stub fetch again.
// jsdom has no ResizeObserver, so it gets one that never reports a resize.
beforeEach(() => {
    vi.stubGlobal(
        'ResizeObserver',
        class {
            observe = vi.fn();

            unobserve = vi.fn();

            disconnect = vi.fn();
        },
    );
    vi.stubGlobal(
        'fetch',
        vi.fn().mockRejectedValue(new Error('No network in tests')),
    );
});
