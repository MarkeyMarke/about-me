import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tabs } from '../Tabs';
import type { TabItem } from '../types';

const tabData: [TabItem, ...TabItem[]] = [
    { id: 'one', label: 'One', content: 'First panel' },
    { id: 'two', label: 'Two', content: 'Second panel' },
    { id: 'three', label: 'Three', content: 'Third panel' },
];

const renderTabs = () => {
    render(<Tabs tabData={tabData} label="Numbers" />);
    return {
        one: screen.getByRole('tab', { name: 'One' }),
        two: screen.getByRole('tab', { name: 'Two' }),
        three: screen.getByRole('tab', { name: 'Three' }),
    };
};

describe('Tabs', () => {
    test('start on the first tab, with its panel shown', () => {
        const { one, two } = renderTabs();

        expect(
            screen.getByRole('tablist', { name: 'Numbers' }),
        ).toBeInTheDocument();
        expect(one).toHaveAttribute('aria-selected', 'true');
        expect(two).toHaveAttribute('aria-selected', 'false');
        const panel = screen.getByRole('tabpanel', { name: 'One' });
        expect(panel).toHaveTextContent('First panel');
        expect(one).toHaveAttribute('aria-controls', panel.id);
        expect(two).not.toHaveAttribute('aria-controls');
    });

    test('only the selected tab is a Tab stop', () => {
        const { one, two, three } = renderTabs();

        expect(one).toHaveAttribute('tabindex', '0');
        expect(two).toHaveAttribute('tabindex', '-1');
        expect(three).toHaveAttribute('tabindex', '-1');
    });

    test('select a tab by clicking it', async () => {
        const user = userEvent.setup();
        const { two } = renderTabs();

        await user.click(two);

        expect(two).toHaveAttribute('aria-selected', 'true');
        expect(screen.getByRole('tabpanel')).toHaveTextContent('Second panel');
        expect(screen.queryByText('First panel')).not.toBeInTheDocument();
    });

    test.each([
        ['ArrowRight', 'One', 'Two'],
        ['ArrowRight', 'Three', 'One'],
        ['ArrowLeft', 'Two', 'One'],
        ['ArrowLeft', 'One', 'Three'],
        ['Home', 'Three', 'One'],
        ['End', 'One', 'Three'],
    ])('%s from %s focuses %s without selecting it', async (key, from, to) => {
        const user = userEvent.setup();
        renderTabs();
        const start = screen.getByRole('tab', { name: from });
        await user.click(start);

        await user.keyboard(`{${key}}`);

        const target = screen.getByRole('tab', { name: to });
        expect(target).toHaveFocus();
        expect(target).toHaveAttribute('aria-selected', 'false');
        expect(start).toHaveAttribute('aria-selected', 'true');
    });

    test('arrow keys keep moving from the focused tab', async () => {
        const user = userEvent.setup();
        const { one, three } = renderTabs();
        await user.click(one);

        await user.keyboard('{ArrowRight}{ArrowRight}');

        expect(three).toHaveFocus();
        expect(one).toHaveAttribute('aria-selected', 'true');
    });

    test.each([
        ['Enter', '{Enter}'],
        ['Space', ' '],
    ])('%s selects the focused tab', async (_name, keys) => {
        const user = userEvent.setup();
        const { one, two } = renderTabs();
        await user.click(one);
        await user.keyboard('{ArrowRight}');

        await user.keyboard(keys);

        expect(two).toHaveAttribute('aria-selected', 'true');
        expect(two).toHaveFocus();
        expect(screen.getByRole('tabpanel')).toHaveTextContent('Second panel');
    });

    test('ignore other keys', async () => {
        const user = userEvent.setup();
        const { one } = renderTabs();
        await user.click(one);

        await user.keyboard('{ArrowDown}');

        expect(one).toHaveAttribute('aria-selected', 'true');
        expect(one).toHaveFocus();
    });

    test('show the tab chosen by the parent', () => {
        render(<Tabs tabData={tabData} label="Numbers" selectedId="two" />);

        expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute(
            'aria-selected',
            'true',
        );
        expect(screen.getByRole('tabpanel')).toHaveTextContent('Second panel');
    });

    test('report a click to the parent instead of switching', async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();
        render(
            <Tabs
                tabData={tabData}
                label="Numbers"
                selectedId="one"
                onSelect={onSelect}
            />,
        );

        await user.click(screen.getByRole('tab', { name: 'Two' }));

        expect(onSelect).toHaveBeenCalledWith('two');
        expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute(
            'aria-selected',
            'true',
        );
    });

    test('switch and report a click when the parent only listens', async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();
        render(<Tabs tabData={tabData} label="Numbers" onSelect={onSelect} />);

        await user.click(screen.getByRole('tab', { name: 'Two' }));

        expect(onSelect).toHaveBeenCalledWith('two');
        expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute(
            'aria-selected',
            'true',
        );
    });

    test('report Enter on a focused tab to the parent', async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();
        render(
            <Tabs
                tabData={tabData}
                label="Numbers"
                selectedId="one"
                onSelect={onSelect}
            />,
        );
        screen.getByRole('tab', { name: 'One' }).focus();

        await user.keyboard('{ArrowRight}{Enter}');

        expect(onSelect).toHaveBeenCalledWith('two');
    });

    test('pass the tab list to the parent', () => {
        const ref = createRef<HTMLDivElement>();
        render(<Tabs tabData={tabData} label="Numbers" tabListRef={ref} />);

        expect(ref.current).toBe(screen.getByRole('tablist'));
    });
});
