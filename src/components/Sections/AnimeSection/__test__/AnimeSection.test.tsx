import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AnimeSection } from '../AnimeSection';
import { useTabsLayout } from '../useTabsLayout';
import {
    getAniListProfile,
    type AniListProfile,
} from '../../../../services/anilist';
import {
    ANIME_STATS_FALLBACK,
    FAVORITE_ANIME_TABS,
    SAVED_AVATAR_SOURCE_URL,
    SAVED_AVATAR_SRC,
} from '../../../../constants/data/favoriteAnime';
import tabStyles from '../../../Tab/__styles__/Tabs.module.scss';
import styles from '../__styles__/AnimeSection.module.scss';

vi.mock('../useTabsLayout');
// Pictures load at once; the test environment never loads images
vi.mock('../utils/loadImage', () => ({
    loadImage: () => Promise.resolve(true),
}));
vi.mock('../../../../services/anilist', async (importOriginal) => ({
    ...(await importOriginal<typeof import('../../../../services/anilist')>()),
    getAniListProfile: vi.fn(),
}));

// Like the real helper, every call gets the same promise
const answerWith = (profile: AniListProfile | null) => {
    vi.mocked(getAniListProfile).mockReturnValue(Promise.resolve(profile));
};

// AniList hasn't answered yet
const stillLoading = () =>
    new Promise<never>(() => {
        // Never answers
    });

const { small } = tabStyles as Record<'small', string>;
const { anilistLink } = styles as Record<'anilistLink', string>;

const [firstTab, , thirdTab, fourthTab] = FAVORITE_ANIME_TABS as [
    (typeof FAVORITE_ANIME_TABS)[number],
    (typeof FAVORITE_ANIME_TABS)[number],
    (typeof FAVORITE_ANIME_TABS)[number],
    (typeof FAVORITE_ANIME_TABS)[number],
];

// Renders and lets an already-answered AniList request show
const renderSection = async () => {
    let result: ReturnType<typeof render> | undefined;
    await act(async () => {
        result = render(<AnimeSection sectionRef={{ current: null }} />);
        // Lets answered promises (AniList, then the avatar picture) settle
        await new Promise((resolve) => {
            setTimeout(resolve, 0);
        });
    });
    if (!result) {
        throw new Error('The section did not render');
    }
    return result;
};

// The paragraph's text is split across elements, so match on the whole <p>
const statsParagraph = () =>
    screen.getByText(
        (_, element) =>
            element?.tagName === 'P' &&
            element.textContent.includes('League of Legends'),
    );

describe('AnimeSection', () => {
    beforeEach(() => {
        vi.mocked(useTabsLayout).mockReturnValue('regular');
        answerWith(null);
    });

    test('render the intro', async () => {
        await renderSection();

        expect(
            screen.getByRole('heading', { name: 'Why I Watch Anime' }),
        ).toBeInTheDocument();
        expect(statsParagraph()).toHaveTextContent(
            'Mushoku Tensei is my favorite example',
        );
        expect(screen.getByRole('link', { name: 'AniList' })).toHaveAttribute(
            'href',
            'https://anilist.co/user/FiNalStaR/',
        );
        expect(
            screen.getByRole('link', { name: "Mark's AniList avatar" }),
        ).toHaveAttribute('href', 'https://anilist.co/user/FiNalStaR/');
    });

    test('mark the avatar so narrow screens can put it below the text', async () => {
        await renderSection();

        const avatarLink = screen.getByRole('link', {
            name: "Mark's AniList avatar",
        });
        // The ImageLink's outer box, which the section's stylesheet reorders
        expect(avatarLink.parentElement?.parentElement).toHaveClass(
            anilistLink,
        );
    });

    test('shimmer the avatar while AniList loads', async () => {
        vi.mocked(getAniListProfile).mockReturnValue(stillLoading());
        await renderSection();

        const avatarLink = screen.getByRole('link', {
            name: "Mark's AniList avatar",
        });
        expect(avatarLink.querySelector('img')).not.toBeInTheDocument();
    });

    test('show the saved avatar when AniList has the same one', async () => {
        answerWith({
            avatarUrl: SAVED_AVATAR_SOURCE_URL,
            stats: ANIME_STATS_FALLBACK,
        });
        await renderSection();

        expect(
            screen.getByRole('img', { name: "Mark's AniList avatar" }),
        ).toHaveAttribute('src', SAVED_AVATAR_SRC);
    });

    test('show a new avatar from AniList', async () => {
        answerWith({
            avatarUrl: 'https://s4.anilist.co/avatar/new.png',
            stats: ANIME_STATS_FALLBACK,
        });
        await renderSection();

        expect(
            screen.getByRole('img', { name: "Mark's AniList avatar" }),
        ).toHaveAttribute('src', 'https://s4.anilist.co/avatar/new.png');
    });

    test('use the saved numbers and avatar when AniList fails', async () => {
        answerWith(null);
        await renderSection();

        expect(statsParagraph()).toHaveTextContent(
            "I've logged more than 800 anime and about 9,700 episodes on AniList, which works out to roughly 165 days of watching.",
        );
        expect(
            screen.getByRole('img', { name: "Mark's AniList avatar" }),
        ).toHaveAttribute('src', SAVED_AVATAR_SRC);
    });

    test('show the statistics in the paragraph', async () => {
        answerWith({
            avatarUrl: SAVED_AVATAR_SOURCE_URL,
            stats: {
                count: 1234,
                episodesWatched: 12345,
                minutesWatched: 288000,
            },
        });
        await renderSection();

        expect(statsParagraph()).toHaveTextContent(
            "I've logged more than 1,200 anime and about 12,300 episodes on AniList, which works out to roughly 200 days of watching.",
        );
        expect(
            statsParagraph().querySelector('[aria-busy]'),
        ).not.toBeInTheDocument();
    });

    test('show a placeholder while the statistics load', async () => {
        vi.mocked(getAniListProfile).mockReturnValue(stillLoading());
        await renderSection();

        const paragraph = statsParagraph();
        expect(
            paragraph.querySelector('[aria-busy="true"]'),
        ).toBeInTheDocument();
        expect(within(paragraph).getByText('Loading')).toBeInTheDocument();
        expect(paragraph).toHaveTextContent(
            'Mushoku Tensei is my favorite example',
        );
        // The placeholder text, shown as bars
        const bars = paragraph.querySelector('[inert]');
        expect(bars).toHaveAttribute('aria-hidden', 'true');
        // Keeps the placeholder's hidden AniList link out of the Tab order
        expect(bars).toHaveAttribute('inert');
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
        expect(within(panel).getAllByRole('listitem')).toHaveLength(10);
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

    test('use small tabs when only those fit', async () => {
        vi.mocked(useTabsLayout).mockReturnValue('small');
        await renderSection();

        screen.getAllByRole('tab').forEach((tab) => {
            expect(tab).toHaveClass(small);
        });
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

        const list = screen.getByRole('list', { name: fourthTab.label });
        expect(within(list).getAllByRole('listitem')).toHaveLength(10);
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
            screen.getByRole('list', { name: thirdTab.label }),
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
            statsParagraph().querySelector('[aria-busy]'),
        ).not.toBeInTheDocument();
        expect(
            screen.getByRole('img', { name: "Mark's AniList avatar" }),
        ).toBeInTheDocument();
    });

    test('start each genre at its first card in the dropdown', async () => {
        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        await renderSection();
        const [, secondCard] = within(
            screen.getByRole('list', { name: firstTab.label }),
        ).getAllByRole('link');
        secondCard?.focus();

        await userEvent.selectOptions(
            screen.getByRole('combobox', { name: 'Genre' }),
            thirdTab.id,
        );

        const [firstCard] = within(
            screen.getByRole('list', { name: thirdTab.label }),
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
