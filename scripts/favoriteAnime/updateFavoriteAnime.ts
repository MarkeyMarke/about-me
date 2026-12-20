import { readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { format, resolveConfig } from 'prettier';
import { ANIME_PICKS } from './picks.ts';
import { buildFavoriteAnime } from './utils/buildFavoriteAnime.ts';
import { downloadAvatar } from './utils/downloadAvatar.ts';
import { fetchAniList } from './utils/fetchAniList.ts';
import { getSuggestions } from './utils/getSuggestions.ts';
import { renderDataFile } from './utils/renderDataFile.ts';

// Rebuilds the Anime section's data from Mark's AniList: `npm run anime:update`

const ANILIST_USER = 'FiNalStaR';
const OUTPUT_PATH = fileURLToPath(
    new URL('../../src/constants/data/favoriteAnime.ts', import.meta.url),
);
const IMAGES_URL = new URL('../../src/images/', import.meta.url);
const AVATAR_NAME = 'anilistAvatar';

const update = async () => {
    const { entries, avatarUrl, stats } = await fetchAniList(ANILIST_USER);
    // Throws before anything is written if a pick is adult, missing,
    // unscored or duplicated, or a tab doesn't have 10 picks
    const tabs = buildFavoriteAnime(ANIME_PICKS, entries);
    const { bytes, extension } = await downloadAvatar(avatarUrl);
    const avatarFileName = `${AVATAR_NAME}.${extension}`;
    const source = await format(
        renderDataFile(
            tabs,
            { fileName: avatarFileName, sourceUrl: avatarUrl },
            stats,
        ),
        {
            ...(await resolveConfig(OUTPUT_PATH)),
            parser: 'typescript',
        },
    );

    await writeFile(new URL(avatarFileName, IMAGES_URL), bytes);
    await writeFile(OUTPUT_PATH, source);
    // Only once the new copy and the data file pointing at it are written,
    // remove any earlier copy, which may have had another file type
    const oldAvatars = (await readdir(IMAGES_URL)).filter(
        (name) => name.startsWith(`${AVATAR_NAME}.`) && name !== avatarFileName,
    );
    await Promise.all(oldAvatars.map((name) => rm(new URL(name, IMAGES_URL))));

    console.log(`Wrote ${OUTPUT_PATH}\n`);
    tabs.forEach(({ label, anime }) => {
        console.log(`${label}: ${anime.map(({ title }) => title).join(', ')}`);
    });
    console.log(
        `\nStatistics: ${stats.count} anime, ${stats.episodesWatched} episodes, ${stats.minutesWatched} minutes`,
    );

    const suggestions = getSuggestions(ANIME_PICKS, entries);
    console.log(`\nScored 90+ and not picked (${suggestions.length}):`);
    suggestions.forEach(({ anilistId, score, title, genres }) => {
        console.log(`${anilistId}  ${score}  ${title}  (${genres.join(', ')})`);
    });
};

update().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
});
