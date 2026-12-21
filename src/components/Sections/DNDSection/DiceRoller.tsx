import cn from 'classnames';
import { useEffect, useRef, useState } from 'react';
import { faDiceD20 } from '@fortawesome/free-solid-svg-icons/faDiceD20';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getRandomNumber } from '../../../utils/getRandomNumber';
import { getRollResponse } from './utils/getRollResponse';
import styles from './__styles__/DiceRoller.module.scss';

// Shown in the bubble before the first roll
const ROLL_PROMPT = 'Roll for initiative!';

export function DiceRoller() {
    const diceRef = useRef<SVGSVGElement>(null);
    const [diceText, setDiceText] = useState('20');
    const [isRolling, setIsRolling] = useState(false);
    const [announcement, setAnnouncement] = useState('');
    const [response, setResponse] = useState<string>(ROLL_PROMPT);
    // The last reaction, read when picking the next. A ref rather than a
    // state updater, which StrictMode runs twice and would draw twice.
    const lastResponseRef = useRef<string>(undefined);

    useEffect(() => {
        const dice = diceRef.current;
        const handleAnimationEnd = () => {
            const newNumber = getRandomNumber(1, 20);
            const newResponse = getRollResponse(
                newNumber,
                lastResponseRef.current,
            );
            lastResponseRef.current = newResponse;
            setDiceText(String(newNumber));
            setResponse(newResponse);
            setAnnouncement(`You rolled ${newNumber}. ${newResponse}`);
            setIsRolling(false);
        };
        dice?.addEventListener('animationend', handleAnimationEnd, true);
        return () => {
            dice?.removeEventListener('animationend', handleAnimationEnd, true);
        };
    }, []);

    const handleClick = () => {
        const dice = diceRef.current;
        if (!dice) {
            return;
        }
        setIsRolling(true);
        dice.style.animationPlayState = 'running';
        dice.style.animationName = 'none';
        window.requestAnimationFrame(() => {
            setTimeout(() => {
                dice.style.animationName = '';
            }, 0);
        });
    };

    return (
        <>
            <button
                type="button"
                // Starts with the shown number, so voice control users can say it.
                aria-label={`${diceText}: Roll a d20`}
                className={styles.diceRollerButton}
                onClick={handleClick}
            >
                <span className={cn(isRolling && styles.rolling)}>
                    <strong>{diceText}</strong>
                </span>
                <FontAwesomeIcon
                    icon={faDiceD20}
                    className={styles.dice}
                    ref={diceRef}
                />
            </button>
            {/* Keeps the bubble's space so nothing moves between rolls */}
            <div className={styles.bubbleSpace}>
                <p className={cn(styles.bubble, isRolling && styles.rolling)}>
                    {response}
                </p>
            </div>
            {/* Read out each new roll with its reaction */}
            <div className="visually-hidden" aria-live="polite">
                {announcement}
            </div>
        </>
    );
}
