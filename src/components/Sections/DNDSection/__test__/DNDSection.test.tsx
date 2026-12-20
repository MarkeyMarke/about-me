import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import { DNDSection } from '../DNDSection';

describe('DNDSection', () => {
    test('show the section with its dice roller and links', () => {
        render(<DNDSection sectionRef={createRef()} />);

        const section = screen.getByRole('region', {
            name: 'Dungeons & Dragons',
        });
        expect(
            within(section).getByRole('heading', {
                level: 3,
                name: 'Why I Play D&D',
            }),
        ).toBeInTheDocument();
        expect(
            within(section).getByRole('button', { name: /Roll a d20/ }),
        ).toBeInTheDocument();
        // Once, in the dice roller's bubble
        expect(
            within(section).getByText('Roll for initiative!'),
        ).toBeInTheDocument();

        [
            'Foundry Virtual Tabletop logo',
            'The Forge logo',
            'D&D Beyond logo',
        ].forEach((name) => {
            expect(within(section).getByRole('link', { name })).toHaveAttribute(
                'target',
                '_blank',
            );
        });
    });
});
