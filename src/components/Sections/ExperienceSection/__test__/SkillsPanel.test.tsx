import { render, screen } from '@testing-library/react';
import { useIsDeviceNarrower } from '../../../../services/viewport';
import { SKILLS } from '../../../../constants/data/skills';
import { SkillsPanel } from '../SkillsPanel';

vi.mock('../../../../services/viewport');

// Skill titles in the order screen readers reach them
const headingOrder = () =>
    screen.getAllByRole('heading').map((heading) => heading.textContent);

describe('SkillsPanel', () => {
    test('list every skill in order on narrow screens', () => {
        vi.mocked(useIsDeviceNarrower).mockReturnValue(true);
        render(<SkillsPanel />);

        expect(headingOrder()).toEqual(SKILLS.map(({ title }) => title));
    });

    test('read the first column, then the second, on wide screens', () => {
        vi.mocked(useIsDeviceNarrower).mockReturnValue(false);
        render(<SkillsPanel />);

        const titlesInColumn = (column: number) =>
            SKILLS.filter((skill) => skill.column === column).map(
                ({ title }) => title,
            );
        expect(headingOrder()).toEqual([
            ...titlesInColumn(1),
            ...titlesInColumn(2),
        ]);
        expect(
            screen.getByRole('heading', { name: 'Localization' }),
        ).toBeInTheDocument();
    });
});
