import { getRandomRadius } from '../getRandomRadius';

describe('getRandomRadius', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    test('return 10vh at the low end of the range', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0);

        expect(getRandomRadius()).toBe('10vh');
    });

    test('return 35vh at the high end of the range', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.9999);

        expect(getRandomRadius()).toBe('35vh');
    });
});
