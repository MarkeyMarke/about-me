import { fireEvent, render, screen } from '@testing-library/react';
import { AnimatedWallpaper } from '../AnimatedWallpaper';

const renderWallpaper = ({ isPaused = false } = {}) => {
    const { rerender, unmount } = render(
        <AnimatedWallpaper isPaused={isPaused} />,
    );
    return {
        rerender,
        wallpaper: screen.getByTestId('wallpaper'),
        circles: screen.getAllByTestId('wallpaper-circle'),
        unmount,
    };
};

describe('AnimatedWallpaper', () => {
    afterEach(() => {
        vi.restoreAllMocks();
        vi.useRealTimers();
    });

    test('draw 20 circles that screen readers skip', () => {
        const { wallpaper, circles } = renderWallpaper();

        expect(wallpaper).toHaveAttribute('aria-hidden', 'true');
        expect(circles).toHaveLength(20);
        circles.forEach((circle, index) => {
            expect(circle).toHaveStyle({ animationDelay: `${index}s` });
            expect(circle.style.getPropertyValue('--start-x')).toMatch(/vw$/);
        });
    });

    test('move a circle somewhere new after each drift', () => {
        vi.useFakeTimers();
        const { circles } = renderWallpaper();
        const circle = circles[0] as HTMLElement;
        vi.spyOn(Math, 'random').mockReturnValue(0);

        fireEvent.animationEnd(circle);

        expect(circle.style.getPropertyValue('--start-x')).toBe('0vw');
        expect(circle.style.getPropertyValue('--end-y')).toBe('0vh');
        // Inline values as the code sets them: computed styles would turn vh
        // into pixels, and tests load no CSS animations to compare against
        expect(circle.style.getPropertyValue('height')).toBe('10vh');
        // The animation restarts on the next frame
        expect(circle.style.getPropertyValue('animation-name')).toBe('none');
        vi.runAllTimers();
        expect(circle.style.getPropertyValue('animation-name')).toBe('');
    });

    test('keep every circle as it is when paused or played', () => {
        const { circles, rerender } = renderWallpaper();
        const styles = circles.map((circle) => circle.style.cssText);

        rerender(<AnimatedWallpaper isPaused />);
        rerender(<AnimatedWallpaper isPaused={false} />);

        expect(circles.map((circle) => circle.style.cssText)).toEqual(styles);
    });

    test('start with every circle already showing when paused', () => {
        const { circles } = renderWallpaper({ isPaused: true });

        // A negative delay starts the drift partway through. With the usual
        // delays, a wallpaper paused from the start would be empty.
        circles.forEach((circle) => {
            expect(parseFloat(circle.style.animationDelay)).toBeLessThan(0);
        });

        // The next drift starts from the beginning again
        const circle = circles[0] as HTMLElement;
        fireEvent.animationEnd(circle);
        expect(circle).toHaveStyle({ animationDelay: '0s' });
    });

    test('stop moving circles once removed', () => {
        const { circles, unmount } = renderWallpaper();
        const circle = circles[0] as HTMLElement;
        const startX = circle.style.getPropertyValue('--start-x');
        unmount();
        vi.spyOn(Math, 'random').mockReturnValue(0.5);

        fireEvent.animationEnd(circle);

        expect(circle.style.getPropertyValue('--start-x')).toBe(startX);
    });
});
