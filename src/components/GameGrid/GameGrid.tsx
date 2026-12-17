import GameCard, { type GameCardProps } from './GameCard';
import styles from './__styles__/GameGrid.module.scss';

export interface Game extends GameCardProps {
    id: string;
}

interface GameGridProps {
    games: readonly Game[];
}

function GameGrid({ games }: GameGridProps) {
    return (
        <ul className={styles.gameGrid}>
            {games.map(({ id, title, href, imageSrc, imageSrcSet }) => (
                <li key={id}>
                    <GameCard
                        title={title}
                        href={href}
                        imageSrc={imageSrc}
                        imageSrcSet={imageSrcSet}
                    />
                </li>
            ))}
        </ul>
    );
}

export default GameGrid;
