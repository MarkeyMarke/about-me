import { getRandomCoords } from '../getRandomCoords';

describe('getRandomCoords', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    test('use viewport units for each CSS variable, in order', () => {
        vi.spyOn(Math, 'random')
            .mockReturnValueOnce(0)
            .mockReturnValueOnce(0.25)
            .mockReturnValueOnce(0.5)
            .mockReturnValueOnce(0.9999);

        expect(getRandomCoords()).toEqual({
            '--start-x': '0vw',
            '--start-y': '25vh',
            '--end-x': '50vw',
            '--end-y': '100vh',
        });
    });
});
