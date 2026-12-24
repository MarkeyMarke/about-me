---
name: update-page-data
description: Use when Mark asks to update, refresh or change the page's data - favorite anime, AniList avatar or statistics, Steam avatar, favorite games, work experience, education, skills, the quotes for the quote of the day or the link preview thumbnail (the picture LinkedIn shows) - or asks if that thumbnail is out of date, or what anime or quotes to add.
---

# Updating the page's data

The page's content lives in the `constants/` folder of the section that shows it (`src/components/Sections/<Section>/constants/`), and its pictures in that section's `images/` folder. Nothing regenerates it: each file is edited by hand, following the section below for that data. Change only the content Mark asked about (which picks, games or entries), but bring everything derived from a live source up to date, as the anime section says. Keep each file's existing style, and run the checks at the end.

Run any throwaway fetch or calculation in your scratchpad, never in the repo.

## Anime

**File:** `src/components/Sections/AnimeSection/constants/favoriteAnime.ts`

**Every anime update is a full rebuild**, even for one swapped pick: query AniList fresh and recompute the whole file from the current picks (the cards in the file, plus Mark's changes). Scores, cover addresses (they're hashed and change when AniList replaces a cover), card order, tab order, statistics and the avatar can all have changed since the last update, and a partial edit leaves them stale or broken.

**Source:** Mark's AniList, user `FiNalStaR` (the same name as `src/components/Sections/AnimeSection/constants/anilistUserName.ts`). Ask AniList's public GraphQL API, no key needed: `POST https://graphql.anilist.co` with `Content-Type: application/json`, body `{ "query": QUERY, "variables": { "userName": "FiNalStaR" } }`:

```graphql
query ($userName: String) {
    MediaListCollection(userName: $userName, type: ANIME) {
        lists {
            entries {
                score(format: POINT_100)
                media {
                    id
                    isAdult
                    title {
                        english
                        romaji
                    }
                    genres
                    popularity
                    coverImage {
                        large
                        extraLarge
                    }
                    relations {
                        edges {
                            relationType
                            node {
                                id
                            }
                        }
                    }
                }
            }
        }
    }
    User(name: $userName) {
        avatar {
            large
        }
        statistics {
            anime {
                count
                episodesWatched
                minutesWatched
            }
        }
    }
}
```

AniList returns a show once per list it's on (custom lists too), so keep one entry per media `id`. A score of 0 means not scored.

**The tabs.** Six tabs, each standing for some AniList genres:

| `id`                           | `label`                  | Genres                  |
| ------------------------------ | ------------------------ | ----------------------- |
| `anime-sports-music`           | Sports & Music           | Sports, Music           |
| `anime-psychological-thriller` | Psychological & Thriller | Psychological, Thriller |
| `anime-drama`                  | Drama                    | Drama                   |
| `anime-romance-comedy`         | Romance & Comedy         | Romance, Comedy         |
| `anime-fantasy-adventure`      | Fantasy & Adventure      | Fantasy, Adventure      |
| `anime-action`                 | Action                   | Action                  |

**Rules for the picks** (stop and tell Mark if a requested pick breaks one):

- Exactly 10 anime per tab, and no anime in two tabs.
- Every pick is on Mark's list, scored (above 0), and not marked `isAdult`.
- **Card order in a tab:** by series score, high to low; ties by AniList `popularity`, high to low; then lower `id` first. A show's series score is the best score among it and every show on the list linked to it through `SEQUEL` or `PREQUEL` relations, followed in both directions and repeatedly (seasons 1 to 4 all count).
- **Tab order:** by Mark's mean score over every scored, non-adult show on his list with at least one of the tab's genres, high to low.
- **Card fields:** `anilistId`; `title`: keep the card's current title if it already exists (several are shortened series names, like `Re:Zero`), otherwise the English title, else romaji, shortened by hand if it's a long season name; `coverUrl` = `coverImage.large`; `coverUrl2x` = `coverImage.extraLarge`, or `large` when that's null.

**Statistics fallback:** `ANIME_STATS_FALLBACK` = `User.statistics.anime` (`count`, `episodesWatched`, `minutesWatched`). The page shows live numbers; these only show when AniList fails.

**Avatar:** set `LAST_KNOWN_AVATAR_URL` to `User.avatar.large`. The page loads the live address itself; this one only shows when AniList's API doesn't answer.

**Suggesting anime to add:** shows scored 90 or more, not adult, and not a picked show or part of a picked show's series (same `SEQUEL`/`PREQUEL` chain), by score then popularity. Show their title, score and genres.

## Favorite games

**File:** `src/components/Sections/GameDevSection/constants/favoriteGames.ts`

**Source:** the favorite games on Mark's Discord profile, which holds 20. You can't read Discord: ask Mark for the list (names or a screenshot).

**Rules:**

- Exactly 20 games (a test checks this), in the same order as on Discord.
- Games on Steam use `createSteamCover()`, with their Steam app ID: covers and links come from Steam. Find the ID with `https://store.steampowered.com/api/storesearch/?term=<name>&cc=us` and confirm it on `https://store.steampowered.com/app/<id>/`.
- If a game isn't on Steam, stop and ask Mark before adding it. Once he agrees to a Nintendo store card, use `createNintendoCover()`: `href` is the game's page on `https://www.nintendo.com/us/store/products/`, and its cover is saved in `src/components/Sections/GameDevSection/images/` at 300x450 (`<game>Cover.jpg`) and 600x900 (`<game>Cover2x.jpg`). Nintendo's store art is 16:9, so look for portrait 2:3 art first: a game on Xbox has a 1440x2160 `Poster` in `https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=<xbox id>&market=US&languages=en-US` (add `?w=600&h=900&format=jpg&q=85` to its address). Otherwise crop Nintendo's art with `ar_2:3,c_fill,g_auto,w_<width>/f_jpg/q_auto/` in its address, and look at the result: a crop can cut the logo. Delete a cover nothing imports anymore.
- `id` is a short unique abbreviation, like the existing ones (`BG3`, `CO:E33`); `title` is the store's name for the edition.

## Steam avatar

**File:** `src/components/Sections/GameDevSection/images/steamAvatar.<type>` (the page only shows this saved copy: Steam doesn't let a browser read profile data from another site, so there's no live avatar)

**Source:** Mark's Steam profile, `https://steamcommunity.com/id/finaistar/` (the same address as `steamProfileHref` in `src/components/Sections/GameDevSection/GameDevSection.tsx`). Its public XML, `https://steamcommunity.com/id/finaistar/?xml=1`, needs no key; the avatar's address is in `<avatarFull>`. If `<privacyState>` isn't `public`, stop and ask Mark to make the profile public.

**Steps:** download the `<avatarFull>` address over `src/components/Sections/GameDevSection/images/steamAvatar.<type>` and look at it. Steam serves JPEG; if the response's `Content-Type` is another image type, save it with that extension instead, delete the old file, and update the import in `GameDevSection.tsx`.

## Work experience and education

**Files:** `src/components/Sections/ExperienceSection/constants/workExperience.ts`, `src/components/Sections/ExperienceSection/constants/education.ts`, logos in `src/components/Sections/ExperienceSection/images/`

**Source:** Mark gives the content (it comes from his LinkedIn, which you can't read).

**Rules:**

- Most recent first, each with a unique `id`.
- Same fields as the existing entries (`src/components/Sections/ExperienceSection/types.ts`). Dates read like `August 2020 - Present`.
- Logo: save it in `src/components/Sections/ExperienceSection/images/` (camelCase name ending in `Logo`), import it, and set its alt text to `<Name> logo`. Delete a logo nothing imports anymore.

## Skills

**File:** `src/components/Sections/ExperienceSection/constants/skills.ts`

**Source:** Mark gives the content.

**Rules:**

- The array order is the order on narrow screens (one column); `column` (1 or 2) places the skill on wide screens, keeping the array order within a column.
- `icon` is a Font Awesome icon imported by its own path (`@fortawesome/free-brands-svg-icons/faJs`), or a custom one defined at the top of `skills.ts` (like `faCSharp`).

## Quotes for the quote of the day

**File:** `src/components/Sections/WelcomeSection/constants/favoriteQuotes.ts`

**Source:** Mark picks the quotes. When he asks for ideas, draft candidates, but list them for him to approve before adding any. Check each line's wording against a source and use the most common English translation; tell Mark when translations differ, and don't add a line you can't find a source for.

**Rules** (the data test checks the first four):

- At least 15 quotes, and no quote twice.
- The text is at most `MAX_QUOTE_LENGTH` characters (160) and the credit, `Character, Work`, at most `MAX_QUOTE_CREDIT_LENGTH` (60), both set in the data test, `__test__/favoriteQuotes.test.ts`. Shorten a quote by picking a shorter line, never by raising a cap.
- At most three quotes from the same work.
- `href` is `getAniListAnimeUrl(<id>)` for anime or `getSteamStoreUrl(<app id>)` for games, or left out when the work is on neither. For anime, use the AniList entry for the season the line is said in.
- Only from anime and games Mark likes, and safe for work.
- Leave out lines that could read, out of context, like Mark's own mean or selfish view.
- Prefer lines that make sense to someone who hasn't seen the show or played the game.

Adding or removing a quote reshuffles the daily order for everyone (the order is shuffled per run of as many days as there are quotes). That's expected; mention it to Mark.

## Link preview thumbnail

The picture LinkedIn and other sites show when the page is shared.

**Files:** `public/linkPreview.png` (1200x627), rendered from `linkPreview/card.html` and `linkPreview/photo.png` in this skill's folder. The `og:` tags in `index.html` point to it. Never edit the picture itself: change the card and render it again.

**Is it out of date?** Nothing on the card is live, so compare each part with its source. It's out of date if any differs:

| On the card                                 | Source                                                                                          |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `photo.png`                                 | Mark's GitHub avatar, byte for byte (command below)                                             |
| Name                                        | `src/components/NavBar/NavBar.tsx`                                                              |
| "Web developer"                             | The About Me text in `src/components/Sections/WelcomeSection/WelcomeSection.tsx`                |
| `--surface`, `--circle`, `--text`, `--role` | `$surface`, `$placeholder-shimmer`, `$on-surface`, `$link` in `src/constants/scss/_colors.scss` |
| The name's font                             | `$nav-family` in `src/constants/scss/_fonts.scss`                                               |

Run in Git Bash from the project's root. The address is `GITHUB_AVATAR_URL` in `src/components/Sections/WelcomeSection/utils/getProfilePictureSrc.ts`:

```sh
curl -sSf -o <scratchpad>/photo.png '<GITHUB_AVATAR_URL>' && cmp <scratchpad>/photo.png .claude/skills/update-page-data/linkPreview/photo.png && echo same
```

`same` means the photo is current. `differ` or `EOF` means Mark changed it. A `curl` error means it couldn't be checked, so say that instead of calling it current.

**Steps to update it:**

1. Copy the downloaded photo over `linkPreview/photo.png`, and change whatever else differs in `card.html`. If the name or role changed, update the title, descriptions and `og:image:alt` in `index.html` too.
2. Render it on Mark's Windows PC, since the name needs the Impact font: `npx playwright screenshot --browser=chromium --viewport-size=1200,627 "file:///<project root>/.claude/skills/update-page-data/linkPreview/card.html" public/linkPreview.png`
3. Look at the picture: the photo loaded, and nothing is cut off.
4. Run `npm run test:browser -- linkPreview`, as well as the checks at the end.
5. Tell Mark to enter the site's address in [LinkedIn's Post Inspector](https://www.linkedin.com/post-inspector/) once it's deployed. LinkedIn keeps the old picture for about a week otherwise.

## Not covered

The profile picture at the top is Mark's live GitHub avatar, so the page itself needs no update when it changes, but the link preview thumbnail does. The About Me text and contact links live in the Welcome section's component and rarely change. Edit them there if Mark asks.

## Checks after any update

1. `npm run check` (types, lint, formatting) and `npm test`. Format a data file you edited with `npx prettier --write <file>` if lint reports formatting.
2. Look at the changed section in the browser (`npm start`, <http://localhost:3000>): covers, logos and the avatar load and look right.
3. Check whether the link preview thumbnail is out of date, as its section says, whatever the update was about. If it is, tell Mark what differs and offer to update it. Don't change it unless he asked.
4. Tell Mark what changed (for anime: which cards moved, any tab that changed place).
