import PropTypes from 'prop-types';
import './__styles__/GameCard.scss';

const propTypes = {
    title: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
    imageSrc: PropTypes.string.isRequired,
    imageSrcSet: PropTypes.string.isRequired,
};

function GameCard({ title, href, imageSrc, imageSrcSet }) {
    return (
        <a
            className="game-card"
            href={href}
            rel="noopener noreferrer"
            target="_blank"
            aria-label={`${title} on Steam (opens in a new tab)`}
        >
            <img
                className="game-card-image"
                src={imageSrc}
                srcSet={imageSrcSet}
                alt=""
                loading="lazy"
            />
            <span className="game-card-overlay" aria-hidden="true">
                <span className="game-card-title">{title}</span>
            </span>
        </a>
    );
}

GameCard.propTypes = propTypes;
export default GameCard;
