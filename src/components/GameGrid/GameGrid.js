import PropTypes from 'prop-types';
import GameCard from './GameCard';
import './__styles__/GameGrid.scss';

const propTypes = {
    games: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            title: PropTypes.string.isRequired,
            href: PropTypes.string.isRequired,
            imageSrc: PropTypes.string.isRequired,
            imageSrcSet: PropTypes.string.isRequired,
        }),
    ).isRequired,
};

function GameGrid({ games }) {
    return (
        <ul className="game-grid">
            {games.map(({ id, title, href, imageSrc, imageSrcSet }) => (
                <li key={id} className="game-grid-item">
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

GameGrid.propTypes = propTypes;
export default GameGrid;
