import { render, screen, within } from '@testing-library/react';
import { useIsDeviceNarrower } from '../../../../services/useIsDeviceNarrower';
import { SKILLS } from '../../../../constants/skills';
import { SkillsPanel } from '../SkillsPanel';

vi.mock('../../../../services/useIsDeviceNarrower');

const titlesIn = (container: HTMLElement) =>
    within(container)
        .getAllByRole('heading')
        .map((heading) => heading.textContent);

describe('SkillsPanel', () => {
    test('list every skill in order on narrow screens', () => {
        vi.mocked(useIsDeviceNarrower).mockReturnValue(true);
        const { container } = render(<SkillsPanel />);

        expect(titlesIn(container)).toEqual(SKILLS.map(({ title }) => title));
    });

    test('split skills into their columns on wide screens', () => {
        vi.mocked(useIsDeviceNarrower).mockReturnValue(false);
        const { container } = render(<SkillsPanel />);

        const columns = container.firstElementChild?.children ?? [];
        expect(columns).toHaveLength(2);
        [1, 2].forEach((column, index) => {
            expect(titlesIn(columns[index] as HTMLElement)).toEqual(
                SKILLS.filter((skill) => skill.column === column).map(
                    ({ title }) => title,
                ),
            );
        });
        expect(
            screen.getByRole('heading', { name: 'Localization' }),
        ).toBeInTheDocument();
    });
});
