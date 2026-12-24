import '@testing-library/jest-dom/vitest';
import { REDUCED_MOTION_QUERY } from '@/constants/reducedMotionQuery';

// jsdom lacks these browser APIs and tests must not reach the network, so each
// gets a stand-in. matchMedia matches only reduced motion, since jsdom can't
// play animations. Tests that need more stub them again.
class SilentObserver {
    observe = vi.fn();

    unobserve = vi.fn();

    disconnect = vi.fn();
}

beforeEach(() => {
    vi.stubGlobal('ResizeObserver', SilentObserver);
    vi.stubGlobal('IntersectionObserver', SilentObserver);
    vi.stubGlobal('matchMedia', (query: string) => ({
        matches: query === REDUCED_MOTION_QUERY,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    }));
    vi.stubGlobal(
        'fetch',
        vi.fn().mockRejectedValue(new Error('No network in tests')),
    );
});
