import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { GenreSelect } from '../GenreSelect';

const tabs = [
    { id: 'anime-sports-music', label: 'Sports & Music' },
    { id: 'anime-drama', label: 'Drama' },
    { id: 'anime-action', label: 'Action' },
];

describe('GenreSelect', () => {
    test('list the genres in tab order, with the chosen one selected', () => {
        render(
            <GenreSelect
                tabs={tabs}
                selectedId="anime-drama"
                onSelect={vi.fn()}
            />,
        );

        const select = screen.getByRole('combobox', { name: 'Genre' });
        expect(
            within(select)
                .getAllByRole('option')
                .map((option) => option.textContent),
        ).toEqual(['Sports & Music', 'Drama', 'Action']);
        expect(select).toHaveValue('anime-drama');
    });

    test('report the chosen genre', async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();
        render(
            <GenreSelect
                tabs={tabs}
                selectedId="anime-sports-music"
                onSelect={onSelect}
            />,
        );

        await user.selectOptions(
            screen.getByRole('combobox', { name: 'Genre' }),
            'Drama',
        );

        expect(onSelect).toHaveBeenCalledWith('anime-drama');
    });
});
