import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AnimeSection } from '../AnimeSection';
import { useTabsLayout } from '../useTabsLayout';
import { useAniListProfile } from '../useAniListProfile';
import {
    ANIME_STATS_FALLBACK,
    FAVORITE_ANIME_TABS,
    SAVED_AVATAR_SOURCE_URL,
    SAVED_AVATAR_SRC,
} from '../../../../constants/favoriteAnime';
import tabStyles from '../../../Tab/__styles__/Tabs.module.scss';
import styles from '../__styles__/AnimeSection.module.scss';

vi.mock('../useTabsLayout');
vi.mock('../useAniListProfile');

const { small } = tabStyles as Record<'small', string>;
const { placeholder } = styles as Record<'placeholder', string>;

const [firstTab, , thirdTab, fourthTab] = FAVORITE_ANIME_TABS as [
    (typeof FAVORITE_ANIME_TABS)[number],
    (typeof FAVORITE_ANIME_TABS)[number],
    (typeof FAVORITE_ANIME_TABS)[number],
    (typeof FAVORITE_ANIME_TABS)[number],
];

const renderSection = () =>
    render(<AnimeSection sectionRef={{ current: null }} />);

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
        vi.mocked(useAniListProfile).mockReturnValue({
            loading: false,
            avatarUrl: null,
            stats: ANIME_STATS_FALLBACK,
        });
    });

    test('render the intro', () => {
        renderSection();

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

    test('shimmer the avatar while AniList loads', () => {
        vi.mocked(useAniListProfile).mockReturnValue({
            loading: true,
            avatarUrl: null,
            stats: ANIME_STATS_FALLBACK,
        });
        renderSection();

        const avatarLink = screen.getByRole('link', {
            name: "Mark's AniList avatar",
        });
        expect(avatarLink.querySelector('img')).not.toBeInTheDocument();
    });

    test('show the saved avatar when AniList has the same one', () => {
        vi.mocked(useAniListProfile).mockReturnValue({
            loading: false,
            avatarUrl: SAVED_AVATAR_SOURCE_URL,
            stats: ANIME_STATS_FALLBACK,
        });
        renderSection();

        expect(
            screen.getByRole('img', { name: "Mark's AniList avatar" }),
        ).toHaveAttribute('src', SAVED_AVATAR_SRC);
    });

    test('show a new avatar from AniList', () => {
        vi.mocked(useAniListProfile).mockReturnValue({
            loading: false,
            avatarUrl: 'https://s4.anilist.co/avatar/new.png',
            stats: ANIME_STATS_FALLBACK,
        });
        renderSection();

        expect(
            screen.getByRole('img', { name: "Mark's AniList avatar" }),
        ).toHaveAttribute('src', 'https://s4.anilist.co/avatar/new.png');
    });

    test('show the statistics in the paragraph', () => {
        vi.mocked(useAniListProfile).mockReturnValue({
            loading: false,
            avatarUrl: null,
            stats: {
                count: 1234,
                episodesWatched: 12345,
                minutesWatched: 288000,
            },
        });
        renderSection();

        expect(statsParagraph()).toHaveTextContent(
            "I've logged more than 1,200 anime and about 12,300 episodes on AniList, which works out to roughly 200 days of watching.",
        );
        expect(
            statsParagraph().querySelector('[aria-busy]'),
        ).not.toBeInTheDocument();
    });

    test('show a placeholder while the statistics load', () => {
        vi.mocked(useAniListProfile).mockReturnValue({
            loading: true,
            avatarUrl: null,
            stats: ANIME_STATS_FALLBACK,
        });
        renderSection();

        const paragraph = statsParagraph();
        expect(
            paragraph.querySelector('[aria-busy="true"]'),
        ).toBeInTheDocument();
        expect(within(paragraph).getByText('Loading')).toBeInTheDocument();
        expect(paragraph).toHaveTextContent(
            'Mushoku Tensei is my favorite example',
        );
        const bars = paragraph.querySelector(`.${placeholder}`);
        expect(bars).toHaveAttribute('aria-hidden', 'true');
        expect(
            screen.queryByRole('link', { name: 'AniList' }),
        ).not.toBeInTheDocument();
    });

    test('show the first genre in tabs when they fit', () => {
        renderSection();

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

    test('use small tabs when only those fit', () => {
        vi.mocked(useTabsLayout).mockReturnValue('small');
        renderSection();

        screen.getAllByRole('tab').forEach((tab) => {
            expect(tab).toHaveClass(small);
        });
    });

    test('show a Genre dropdown when tabs do not fit', async () => {
        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        renderSection();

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
        const { rerender } = renderSection();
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

    test('start each genre at its first card in the dropdown', async () => {
        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        renderSection();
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
        const { rerender } = renderSection();
        await userEvent.click(
            screen.getByRole('tab', { name: thirdTab.label }),
        );

        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        rerender(<AnimeSection sectionRef={{ current: null }} />);

        expect(screen.getByRole('combobox', { name: 'Genre' })).toHaveFocus();
    });

    test('keep focus on the genre control when the dropdown becomes tabs', () => {
        vi.mocked(useTabsLayout).mockReturnValue('dropdown');
        const { rerender } = renderSection();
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
        const { rerender } = renderSection();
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
