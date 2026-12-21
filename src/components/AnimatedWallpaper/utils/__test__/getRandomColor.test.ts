import { getRandomColor } from '../getRandomColor';
import { CIRCLE_HEX_COLORS } from '../../constants/circleHexColors';

describe('getRandomColor', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    test('pick the first color at the low end of the range', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0);

        expect(getRandomColor()).toBe(CIRCLE_HEX_COLORS[0]);
    });

    test('pick the last color at the high end of the range', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.9999);

        expect(getRandomColor()).toBe(CIRCLE_HEX_COLORS.at(-1));
    });

    test('always return one of the circle colors', () => {
        for (let i = 0; i < 100; i += 1) {
            expect(CIRCLE_HEX_COLORS).toContain(getRandomColor());
        }
    });
});
