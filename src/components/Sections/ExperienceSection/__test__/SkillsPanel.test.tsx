import { render, screen } from '@testing-library/react';
import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
import { SKILLS } from '../constants/skills';
import { SkillsPanel } from '../SkillsPanel';

vi.mock('@/utils/useIsDeviceNarrower');

// Skill titles in the order screen readers reach them
const getHeadingOrder = () =>
    screen.getAllByRole('heading').map((heading) => heading.textContent);

describe('SkillsPanel', () => {
    test('list every skill in order on narrow screens', () => {
        vi.mocked(useIsDeviceNarrower).mockReturnValue(true);
        render(<SkillsPanel />);

        expect(getHeadingOrder()).toEqual(SKILLS.map(({ title }) => title));
    });

    test('read the first column, then the second, on wide screens', () => {
        vi.mocked(useIsDeviceNarrower).mockReturnValue(false);
        render(<SkillsPanel />);

        const getTitlesInColumn = (column: number) =>
            SKILLS.filter((skill) => skill.column === column).map(
                ({ title }) => title,
            );
        expect(getHeadingOrder()).toEqual([
            ...getTitlesInColumn(1),
            ...getTitlesInColumn(2),
        ]);
        expect(
            screen.getByRole('heading', { name: 'Localization' }),
        ).toBeInTheDocument();
    });
});
