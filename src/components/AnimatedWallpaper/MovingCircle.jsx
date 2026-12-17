import PropTypes from 'prop-types';
import {
    getRandomColor,
    getRandomRadius,
    getRandomCoords,
} from './circleUtils';

const propTypes = {
    spawnDelay: PropTypes.number,
};

function MovingCircle({ spawnDelay = 0 }) {
    return (
        <div
            className="wallpaper-circle"
            style={{
                backgroundColor: getRandomColor(),
                height: getRandomRadius(),
                animationDelay: `${spawnDelay}s`,
                ...getRandomCoords(),
            }}
        />
    );
}

MovingCircle.propTypes = propTypes;
export default MovingCircle;
