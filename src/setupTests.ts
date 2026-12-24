// jest-dom adds custom matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/vitest';

// No test reaches the network. Tests that need an answer stub fetch again.
// jsdom has no ResizeObserver or IntersectionObserver, so both get one that
// never reports anything, and no matchMedia, so it gets one that never
// matches. Tests that need more stub them again.
class SilentObserver {
    observe = vi.fn();

    unobserve = vi.fn();

    disconnect = vi.fn();
}

beforeEach(() => {
    vi.stubGlobal('ResizeObserver', SilentObserver);
    vi.stubGlobal('IntersectionObserver', SilentObserver);
    vi.stubGlobal('matchMedia', () => ({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    }));
    vi.stubGlobal(
        'fetch',
        vi.fn().mockRejectedValue(new Error('No network in tests')),
    );
});
