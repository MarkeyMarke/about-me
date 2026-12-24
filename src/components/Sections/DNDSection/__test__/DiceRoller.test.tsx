import { StrictMode } from 'react';
import {
    fireEvent,
    render,
    screen,
    waitFor,
    within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DICE_ROLL_RESPONSES } from '../constants/diceRollResponses';
import { DiceRoller } from '../DiceRoller';

// The die icon, which screen readers skip
const getDice = () =>
    within(screen.getByRole('button')).getByRole('img', { hidden: true });

// A random draw of 0.3 rolls a 7, which is in the 6 to 10 band
const linesForSeven =
    DICE_ROLL_RESPONSES.find(
        ({ lowest, highest }) => lowest <= 7 && highest >= 7,
    )?.lines ?? [];
const isLineForSeven = (text: string) =>
    (linesForSeven as readonly string[]).includes(text);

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

    test('prompt for initiative before the first roll', () => {
        render(<DiceRoller />);

        expect(screen.getByText('Roll for initiative!')).toBeInTheDocument();
    });

    test('roll a new number when the spin ends, and announce it with a reaction', async () => {
        // Holds the next frame back, so the restart can be checked midway
        vi.useFakeTimers({ toFake: ['requestAnimationFrame'] });
        vi.spyOn(Math, 'random').mockReturnValue(0.3);
        const user = userEvent.setup();
        render(<DiceRoller />);
        const button = screen.getByRole('button');
        const dice = getDice();

        await user.click(button);
        // The spin restarts on the next frame. Inline values as the code sets
        // them, since tests load no CSS animations to compare against.
        expect(dice.style.getPropertyValue('animation-name')).toBe('none');
        vi.advanceTimersToNextFrame();
        await waitFor(() => {
            expect(dice.style.getPropertyValue('animation-name')).toBe('');
        });

        fireEvent.animationEnd(dice);

        expect(button).toHaveAccessibleName('7: Roll a d20');
        const reaction = screen.getByText(isLineForSeven);
        expect(
            screen.queryByText('Roll for initiative!'),
        ).not.toBeInTheDocument();
        expect(
            screen.getByText(`You rolled 7. ${reaction.textContent}`),
        ).toHaveAttribute('aria-live', 'polite');
    });

    test('show a different reaction when the same band comes up twice', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.3);
        render(<DiceRoller />);

        fireEvent.animationEnd(getDice());
        const first = screen.getByText(isLineForSeven).textContent;
        fireEvent.animationEnd(getDice());
        const second = screen.getByText(isLineForSeven).textContent;

        expect(second).not.toBe(first);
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

        // One draw for the number, one for the reaction
        expect(random).toHaveBeenCalledTimes(2);
    });
});
