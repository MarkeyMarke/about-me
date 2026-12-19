import { StrictMode } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { DiceRoller } from '../DiceRoller';
import styles from '../__styles__/DiceRoller.module.scss';

const { rolling } = styles as Record<'rolling', string>;

describe('DiceRoller', () => {
    afterEach(() => {
        vi.restoreAllMocks();
        vi.useRealTimers();
    });

    test('show 20 before the first roll', () => {
        render(<DiceRoller />);

        const button = screen.getByRole('button', { name: '20: Roll a d20' });
        expect(button).toHaveTextContent('20');
        expect(screen.getByText('20').parentElement).not.toHaveClass(rolling);
    });

    test('roll a new number when the spin ends, and announce it', () => {
        vi.useFakeTimers();
        vi.spyOn(Math, 'random').mockReturnValue(0.3);
        render(<DiceRoller />);
        const button = screen.getByRole('button');
        const dice = button.querySelector('svg');
        if (!dice) {
            throw new Error('dice icon missing');
        }

        fireEvent.click(button);
        expect(screen.getByText('20').parentElement).toHaveClass(rolling);
        // The spin restarts on the next frame
        expect(dice.style.animationName).toBe('none');
        act(() => {
            vi.runAllTimers();
        });
        expect(dice.style.animationName).toBe('');

        fireEvent.animationEnd(dice);

        expect(button).toHaveAccessibleName('7: Roll a d20');
        expect(screen.getByText('7').parentElement).not.toHaveClass(rolling);
        expect(screen.getByText('You rolled 7')).toHaveAttribute(
            'aria-live',
            'polite',
        );
    });

    test('roll once per spin, even after the effect re-runs', () => {
        // StrictMode mounts, unmounts and remounts effects, so a listener
        // without cleanup would be added twice and roll twice.
        const random = vi.spyOn(Math, 'random').mockReturnValue(0.3);
        render(
            <StrictMode>
                <DiceRoller />
            </StrictMode>,
        );
        const dice = screen.getByRole('button').querySelector('svg');
        if (!dice) {
            throw new Error('dice icon missing');
        }

        fireEvent.animationEnd(dice);

        expect(random).toHaveBeenCalledTimes(1);
    });
});
