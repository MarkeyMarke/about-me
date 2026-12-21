import { getAniListCoverSrcSet } from '../getAniListCoverSrcSet';

describe('getAniListCoverSrcSet', () => {
    test('offer the large cover at 1x and the extra large one at 2x', () => {
        expect(
            getAniListCoverSrcSet({
                anilistId: 1,
                title: 'X',
                coverUrl: 'a.jpg',
                coverUrl2x: 'b.jpg',
            }),
        ).toBe('a.jpg 1x, b.jpg 2x');
    });
});
