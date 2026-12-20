import { useState } from 'react';
import { getQuoteRotation } from './utils/getQuoteRotation';

/**
 * Which quote to show: the day's quote at first, then the next one in the
 * rotation each time showNext is called, wrapping round to the day's quote.
 */
export function useQuoteRotation(count: number) {
    // Picked once on load, so the quote doesn't change while the page is open
    const [rotation] = useState(() => getQuoteRotation(count, new Date()));
    const [position, setPosition] = useState(rotation.start);

    return {
        index: rotation.order[position] ?? 0,
        isToday: position === rotation.start,
        showNext: () => {
            setPosition((current) => (current + 1) % count);
        },
    };
}
