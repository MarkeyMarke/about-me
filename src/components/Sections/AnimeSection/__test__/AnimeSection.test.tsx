import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
import { AnimeSection } from '../AnimeSection';
import { useTabsLayout } from '../utils/useTabsLayout';
import { getAniListProfile } from '../utils/getAniListProfile';
import type { AniListProfile } from '../types';
import {
    ANIME_STATS_FALLBACK,
    FAVORITE_ANIME_TABS,
    LAST_KNOWN_AVATAR_URL,
} from '../constants/favoriteAnime';

vi.mock('../utils/useTabsLayout');
vi.mock('@/utils/useIsDeviceNarrower');
// Pictures load at once; the test environment never loads images
vi.mock('@/utils/loadImage', () => ({
    loadImage: () => Promise.resolve(true),
}));
vi.mock('../utils/getAniListProfile', async (importOriginal) => ({
    ...(await importOriginal<typeof import('../utils/getAniListProfile')>()),
    getAniListProfile: vi.fn(),
}));

// Like the real helper, every call gets the same promise
const answerWith = (profile: AniListProfile | null) => {
    vi.mocked(getAniListProfile).mockReturnValue(Promise.resolve(profile));
};

// AniList hasn't answered yet
const createPendingRequest = () =>
    new Promise<never>(() => {
        // Never answers
    });

const [firstTab, , thirdTab, fourthTab] = FAVORITE_ANIME_TABS as [
    (typeof FAVORITE_ANIME_TABS)[number],
    (typeof FAVORITE_ANIME_TABS)[number],
    (typeof FAVORITE_ANIME_TABS)[number],
    (typeof FAVORITE_ANIME_TABS)[number],
];

// Waits for the next task, after answered promises have settled
const waitForNextTask = () =>
    new Promise((resolve) => {
        setTimeout(resolve, 0);
    });

// Renders and lets an already-answered AniList request show
const renderSection = async () => {
    let result: ReturnType<typeof render> | undefined;
    await act(async () => {
        result = render(<AnimeSection sectionRef={{ current: null }} />);
        // Lets answered promises (AniList, then the avatar picture) settle
        await waitForNextTask();
    });
    if (!result) {
        throw new Error('The section did not render');
    }
    return result;
};

// The paragraph's text is split across elements, so match on the whole <p>
const getStatsParagraph = () =>
    screen.getByText(
        (_, element) =>
            element?.tagName === 'P' &&
            element.textContent.includes('League of Legends'),
    );

describe('AnimeSection', () => {
    beforeEach(() => {
        vi.mocked(useTabsLayout).mockReturnValue('regular');
        vi.mocked(useIsDeviceNarrower).mockReturnValue(false);
        answerWith(null);
    });

    test('render the intro', async () => {
        await renderSection();

        expect(
            screen.getByRole('heading', { name: 'Why I Watch Anime' }),
        ).toBeInTheDocument();
        expect(getStatsParagraph()).toHaveTextContent(
            'Mushoku Tensei is my favorite example',
        );
        expect(screen.getByRole('link', { name: 'AniList' })).toHaveAttribute(
            'href',
            'https://anilist.co/user/FiNalStaR/',
        );
        expect(
            screen.getByRole('link', {
                name: "More info: Mark's AniList profile",
            }),
        ).toHaveAttribute('href', 'https://anilist.co/user/FiNalStaR/');
    });

    test('reach the avatar after the text on narrow screens', async () => {
        vi.mocked(useIsDeviceNarrower).mockReturnValue(true);
        await renderSection();

        await userEvent.tab();
        expect(screen.getByRole('link', { name: 'AniList' })).toHaveFocus();
        await userEvent.tab();
        expect(
            screen.getByRole('link', {
                name: "More info: Mark's AniList profile",
            }),
        ).toHaveFocus();
    });

    test('mark the avatar busy while AniList loads', async () => {
        vi.mocked(getAniListProfile).mockReturnValue(createPendingRequest());
        await renderSection();

        const avatarLink = screen.getByRole('link', {
            name: "More info: Mark's AniList profile",
        });
        const standIn = within(avatarLink).getByRole('img');
        expect(standIn).toHaveAttribute('aria-busy', 'true');
        expect(standIn).not.toHaveAttribute('src');
    });

    test('show the avatar AniList gives', async () => {
        answerWith({
            avatarUrl: 'https://s4.anilist.co/avatar/new.png',
            stats: ANIME_STATS_FALLBACK,
        });
        await renderSection();

        expect(
            screen.getByRole('img', { name: "Mark's AniList avatar" }),
        ).toHaveAttribute('src', 'https://s4.anilist.co/avatar/new.png');
    });

    test('use the saved numbers and last known avatar when AniList fails', async () => {
        answerWith(null);
        await renderSection();

        expect(getStatsParagraph()).toHaveTextContent(
            "I've logged more than 800 anime and over 9,700 episodes on AniList, which works out to more than 165 days of watching.",
        );
        expect(
            screen.getByRole('img', { name: "Mark's AniList avatar" }),
        ).toHaveAttribute('src', LAST_KNOWN_AVATAR_URL);
    });

    test('show the statistics in the paragraph', async () => {
        answerWith({
            avatarUrl: LAST_KNOWN_AVATAR_URL,
            stats: {
                count: 1234,
                episodesWatched: 12345,
                minutesWatched: 288000,
            },
        });
        await renderSection();

        expect(getStatsParagraph()).toHaveTextContent(
            "I've logged more than 1,200 anime and over 12,300 episodes on AniList, which works out to 200 days of watching.",
        );
        expect(
            within(getStatsParagraph()).queryByText('Loading'),
        ).not.toBeInTheDocument();
    });

    test('show a placeholder while the statistics load', async () => {
        vi.mocked(getAniListProfile).mockReturnValue(createPendingRequest());
        await renderSection();

        const paragraph = getStatsParagraph();
        // Screen readers hear "Loading" in a part of the page marked busy
        expect(
            within(paragraph).getByText('Loading', {
                selector: '[aria-busy="true"] *',
            }),
        ).toBeInTheDocument();
        expect(paragraph).toHaveTextContent(
            'Mushoku Tensei is my favorite example',
        );
        // The placeholder text shows, but screen readers skip it and inert
        // keeps its AniList link out of the Tab order
        expect(
            within(paragraph).getByText('AniList', {
                selector: '[aria-hidden="true"][inert] *',
            }),
        ).toBeInTheDocument();
        expect(
            screen.queryByRole('link', { name: 'AniList' }),
        ).not.toBeInTheDocument();
    });

    test('show the first genre in tabs when they fit', async () => {
        await renderSection();

        const tabList = screen.getByRole('tablist', {
            name: 'Favorite anime by genre',
        });
        const tabs = within(tabList).getAllByRole('tab');
        expect(tabs.map((tab) => tab.textContent)).toEqual(
            FAVORITE_ANIME_TABS.map(({ label }) => label),
        );
        expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

        const panel = screen.getByRole('tabpanel');
        expect(within(panel).getAllByRole('gridcell')).toHaveLength(10);
        const [firstAnime] = firstTab.anime;
        expect(within(panel).getAllByRole('link')[0]).toHaveAccessibleName(
            `${firstAnime?.title ?? ''} on AniList (opens in a new tab)`,
        );
        expect(within(panel).getAllByRole('link')[0]).toHaveAttribute(
            'href',
            `https://anilist.co/anime/${firstAnime?.anilistId ?? ''}`,
        );
        expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
    });

    test('show a Genre dropdown when tabs do not fit', async () => {
        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        await renderSection();

        expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
        await userEvent.selectOptions(
            screen.getByRole('combobox', { name: 'Genre' }),
            // By value: user-event compares option text as HTML, where & is &amp;
            fourthTab.id,
        );

        const grid = screen.getByRole('grid', { name: fourthTab.label });
        expect(within(grid).getAllByRole('gridcell')).toHaveLength(10);
    });

    test('keep the chosen genre when the layout changes', async () => {
        const { rerender } = await renderSection();
        await userEvent.click(
            screen.getByRole('tab', { name: thirdTab.label }),
        );

        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        rerender(<AnimeSection sectionRef={{ current: null }} />);

        expect(screen.getByRole('combobox', { name: 'Genre' })).toHaveValue(
            thirdTab.id,
        );
        expect(
            screen.getByRole('grid', { name: thirdTab.label }),
        ).toBeInTheDocument();
    });

    test('keep the chosen genre when the dropdown becomes tabs', async () => {
        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        const { rerender } = await renderSection();
        await userEvent.selectOptions(
            screen.getByRole('combobox', { name: 'Genre' }),
            fourthTab.id,
        );

        vi.mocked(useTabsLayout).mockReturnValue('regular');
        rerender(<AnimeSection sectionRef={{ current: null }} />);

        expect(
            screen.getByRole('tab', { name: fourthTab.label }),
        ).toHaveAttribute('aria-selected', 'true');
    });

    test('keep the statistics showing after choosing a genre', async () => {
        await renderSection();
        await userEvent.click(
            screen.getByRole('tab', { name: thirdTab.label }),
        );

        expect(
            within(getStatsParagraph()).queryByText('Loading'),
        ).not.toBeInTheDocument();
        expect(
            screen.getByRole('img', { name: "Mark's AniList avatar" }),
        ).toBeInTheDocument();
    });

    test('start each genre at its first card in the dropdown', async () => {
        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        await renderSection();
        const [, secondCard] = within(
            screen.getByRole('grid', { name: firstTab.label }),
        ).getAllByRole('link');
        secondCard?.focus();

        await userEvent.selectOptions(
            screen.getByRole('combobox', { name: 'Genre' }),
            thirdTab.id,
        );

        const [firstCard] = within(
            screen.getByRole('grid', { name: thirdTab.label }),
        ).getAllByRole('link');
        expect(firstCard).toHaveAttribute('tabindex', '0');
    });

    test('keep focus on the genre control when the tabs become a dropdown', async () => {
        const { rerender } = await renderSection();
        await userEvent.click(
            screen.getByRole('tab', { name: thirdTab.label }),
        );

        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        rerender(<AnimeSection sectionRef={{ current: null }} />);

        expect(screen.getByRole('combobox', { name: 'Genre' })).toHaveFocus();
    });

    test('keep focus on the genre control when the dropdown becomes tabs', async () => {
        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        const { rerender } = await renderSection();
        screen.getByRole('combobox', { name: 'Genre' }).focus();

        vi.mocked(useTabsLayout).mockReturnValue('regular');
        rerender(<AnimeSection sectionRef={{ current: null }} />);

        expect(screen.getByRole('tab', { name: firstTab.label })).toHaveFocus();
    });

    test('leave focus alone when it is outside the genre control', () => {
        const { rerender } = render(
            <>
                <button type="button">Elsewhere</button>
                <AnimeSection sectionRef={{ current: null }} />
            </>,
        );
        const elsewhere = screen.getByRole('button', { name: 'Elsewhere' });
        elsewhere.focus();

        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        rerender(
            <>
                <button type="button">Elsewhere</button>
                <AnimeSection sectionRef={{ current: null }} />
            </>,
        );

        expect(elsewhere).toHaveFocus();
    });

    test('leave focus alone after the visitor clicks away from the tabs', async () => {
        const { rerender } = await renderSection();
        await userEvent.click(
            screen.getByRole('tab', { name: thirdTab.label }),
        );
        // Clicking blank page moves focus to nothing in particular
        await userEvent.click(document.body);

        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        rerender(<AnimeSection sectionRef={{ current: null }} />);

        expect(document.body).toHaveFocus();
    });
});
