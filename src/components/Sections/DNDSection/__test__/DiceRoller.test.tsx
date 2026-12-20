import { StrictMode } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { DiceRoller } from '../DiceRoller';

// The die icon, which screen readers skip
const getDice = () =>
    within(screen.getByRole('button')).getByRole('img', { hidden: true });

describe('DiceRoller', () => {
    afterEach(() => {
        vi.restoreAllMocks();
        vi.useRealTimers();
    });

    test('show 20 before the first roll', () => {
        render(<DiceRoller />);

        const button = screen.getByRole('button', { name: '20: Roll a d20' });
        expect(button).toHaveTextContent('20');
    });

    test('roll a new number when the spin ends, and announce it', () => {
        vi.useFakeTimers();
        vi.spyOn(Math, 'random').mockReturnValue(0.3);
        render(<DiceRoller />);
        const button = screen.getByRole('button');
        const dice = getDice();

        fireEvent.click(button);
        // The spin restarts on the next frame. Inline values as the code sets
        // them, since tests load no CSS animations to compare against.
        expect(dice.style.getPropertyValue('animation-name')).toBe('none');
        act(() => {
            vi.runAllTimers();
        });
        expect(dice.style.getPropertyValue('animation-name')).toBe('');

        fireEvent.animationEnd(dice);

        expect(button).toHaveAccessibleName('7: Roll a d20');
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
        fireEvent.animationEnd(getDice());

        expect(random).toHaveBeenCalledTimes(1);
    });
});
