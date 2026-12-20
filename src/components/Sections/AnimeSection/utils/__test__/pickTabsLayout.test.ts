import { pickTabsLayout } from '../pickTabsLayout';

describe('pickTabsLayout', () => {
    test.each([
        [1125, 'regular'],
        [1068, 'regular'],
        [965, 'small'],
        [830, 'small'],
        [775, 'dropdown'],
    ])('with %ipx of room, use %s', (room, layout) => {
        expect(pickTabsLayout(1068, 830, room)).toBe(layout);
    });
});
