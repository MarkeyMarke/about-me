import { useEffect, type RefObject } from 'react';
import { getRandomColor } from './utils/getRandomColor';
import { getRandomRadius } from './utils/getRandomRadius';
import { getRandomCoords } from './utils/getRandomCoords';

const changePosition = (event: AnimationEvent) => {
    const circle = event.target;
    if (!(circle instanceof HTMLElement)) {
        return;
    }

    const coords = getRandomCoords();
    Object.entries(coords).forEach(([key, value]) => {
        circle.style.setProperty(key, value);
    });
    circle.style.backgroundColor = getRandomColor();
    circle.style.height = getRandomRadius();

    // A trick learned from https://kirupa.com/animations/restarting_css_animations.htm
    circle.style.animationName = 'none';
    window.requestAnimationFrame(() => {
        setTimeout(() => {
            circle.style.animationName = '';
        }, 0);
    });
};

export function useMovingCircles(containerRef: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const container = containerRef.current;
        if (!container) {
            return undefined;
        }
        container.addEventListener('animationend', changePosition, true);
        return () => {
            container.removeEventListener('animationend', changePosition, true);
        };
    }, [containerRef]);
}
