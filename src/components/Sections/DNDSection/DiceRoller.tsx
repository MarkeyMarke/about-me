import cn from 'classnames';
import { useEffect, useRef, useState } from 'react';
import { faDiceD20 } from '@fortawesome/free-solid-svg-icons/faDiceD20';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import getRandomNumber from '../../../services/getRandomNumber';
import styles from './__styles__/DiceRoller.module.scss';

function DiceRoller() {
    const diceRef = useRef<SVGSVGElement>(null);
    const [diceText, setDiceText] = useState('20');
    const [isRolling, setIsRolling] = useState(false);

    useEffect(() => {
        diceRef.current?.addEventListener(
            'animationend',
            () => {
                const newNumber = getRandomNumber(1, 20);
                setDiceText(String(newNumber));
                setIsRolling(false);
            },
            true,
        );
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
        <button
            type="button"
            aria-label="Roll a d20"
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
    );
}

export default DiceRoller;
