import { fireEvent, render } from '@testing-library/react';
import { AnimatedWallpaper } from '../AnimatedWallpaper';

const renderWallpaper = () => {
    const { container, unmount } = render(<AnimatedWallpaper />);
    const wallpaper = container.firstElementChild as HTMLElement;
    const circles = Array.from(wallpaper.children) as HTMLElement[];
    return { wallpaper, circles, unmount };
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
            expect(circle.style.animationDelay).toBe(`${index}s`);
            expect(circle.style.getPropertyValue('--startX')).toMatch(/vw$/);
        });
    });

    test('move a circle somewhere new after each drift', () => {
        vi.useFakeTimers();
        const { circles } = renderWallpaper();
        const circle = circles[0] as HTMLElement;
        vi.spyOn(Math, 'random').mockReturnValue(0);

        fireEvent.animationEnd(circle);

        expect(circle.style.getPropertyValue('--startX')).toBe('0vw');
        expect(circle.style.getPropertyValue('--endY')).toBe('0vh');
        expect(circle.style.height).toBe('10vh');
        // The animation restarts on the next frame
        expect(circle.style.animationName).toBe('none');
        vi.runAllTimers();
        expect(circle.style.animationName).toBe('');
    });

    test('stop moving circles once removed', () => {
        const { circles, unmount } = renderWallpaper();
        const circle = circles[0] as HTMLElement;
        const startX = circle.style.getPropertyValue('--startX');
        unmount();
        vi.spyOn(Math, 'random').mockReturnValue(0.5);

        fireEvent.animationEnd(circle);

        expect(circle.style.getPropertyValue('--startX')).toBe(startX);
    });
});
