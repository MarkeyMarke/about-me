import cn from 'classnames';
import { useEffect, useRef, useState } from 'react';
import { faDiceD20 } from '@fortawesome/free-solid-svg-icons/faDiceD20';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getRandomNumber } from '@/utils/getRandomNumber';
import { getRollResponse } from './utils/getRollResponse';
import styles from './__styles__/DiceRoller.module.scss';

const ROLL_PROMPT = 'Roll for initiative!';

/** A d20 to click, with a chat bubble for the DM's reaction to each roll. */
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
            <div className={styles.bubbleSpace}>
                <p className={cn(styles.bubble, isRolling && styles.rolling)}>
                    {response}
                </p>
            </div>
            <div className="visually-hidden" aria-live="polite">
                {announcement}
            </div>
        </>
    );
}
