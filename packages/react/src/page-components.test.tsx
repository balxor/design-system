import { useState } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { preview_Button as Button } from './index';
import { preview_AnchorNav as AnchorNav, preview_BottomDrawer as BottomDrawer, preview_EmptyState as EmptyState, preview_ErrorPage as ErrorPage, preview_EventTimeline as EventTimeline, preview_PageHeader as PageHeader, preview_Schedule as Schedule, type ScheduleTask } from './index';
import { expectNoAxeViolations } from './test-utils';

describe('CMP-052 Page header', () => {
  it('shows one h1, the fields and the actions', async () => {
    const { container } = render(<PageHeader title="host-sample-01" fields={[{ label: 'Site', value: 'Jakarta (sample)' }]} actions={<Button>Scan</Button>} />);
    expect(screen.getByRole('heading', { level: 1, name: 'host-sample-01' })).toBeVisible();
    expect(screen.getByRole('term')).toHaveTextContent('Site');
    expect(screen.getByRole('definition')).toHaveTextContent('Jakarta (sample)');
    expect(screen.getByRole('button', { name: 'Scan' })).toBeVisible();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-053 Anchor navigation', () => {
  const items = [
    { id: 'one', label: 'One' },
    { id: 'two', label: 'Two', error: '2 errors', items: [{ id: 'three', label: 'Three' }] },
  ];
  const page = (tops: Record<string, number>) => (
    <>
      <AnchorNav items={items} />
      {Object.keys(tops).map((id) => (
        <section key={id} id={id} ref={(el) => { if (el) el.getBoundingClientRect = () => ({ top: tops[id] }) as DOMRect; }} />
      ))}
    </>
  );

  it('links to the sections and names the errors', async () => {
    const { container } = render(page({ one: 0, two: 500, three: 900 }));
    const nav = screen.getByRole('navigation', { name: 'On this page' });
    expect(within(nav).getByRole('link', { name: 'Two, 2 errors' })).toHaveAttribute('href', '#two');
    expect(within(nav).getByRole('link', { name: 'One' })).toHaveAttribute('aria-current', 'location');
    await expectNoAxeViolations(container);
  });

  it('follows the scroll position, and keeps a clicked section until the user scrolls', async () => {
    const tops: Record<string, number> = { one: 0, two: 500, three: 900 };
    render(page(tops));
    Object.assign(tops, { one: -500, two: 10, three: 400 });
    fireEvent.scroll(document);
    await vi.waitFor(() => expect(screen.getByRole('link', { name: 'Two, 2 errors' })).toHaveAttribute('aria-current', 'location'));
    await userEvent.click(screen.getByRole('link', { name: 'Three' }));
    fireEvent.scroll(document);
    await new Promise((r) => setTimeout(r, 40));
    expect(screen.getByRole('link', { name: 'Three' })).toHaveAttribute('aria-current', 'location');
    fireEvent.wheel(window);
    fireEvent.scroll(document);
    await vi.waitFor(() => expect(screen.getByRole('link', { name: 'Two, 2 errors' })).toHaveAttribute('aria-current', 'location'));
  });
});

describe('CMP-054 Empty state and error page', () => {
  it('shows the reason, the text and the action', async () => {
    const { container } = render(<EmptyState title="No alerts match the filters" headingLevel={2} actions={<Button>Clear all filters</Button>}>Severity: Critical</EmptyState>);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('No alerts match the filters');
    expect(screen.getByRole('button', { name: 'Clear all filters' })).toBeVisible();
    await expectNoAxeViolations(container);
  });

  it.each([
    ['not-found', 'Page not found'],
    ['no-access', 'You do not have access to this page'],
    ['failed', 'The page could not be loaded'],
    ['maintenance', 'The product is under maintenance'],
  ] as const)('has a standard title for %s', async (kind, title) => {
    const { container } = render(<ErrorPage kind={kind} reference="req-sample" actions={<a href="#home">Home</a>} />);
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeVisible();
    expect(screen.getByText('req-sample')).toBeVisible();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-055 Bottom drawer', () => {
  function Page({ initial = false }: { initial?: boolean }) {
    const [open, setOpen] = useState(initial);
    return (
      <>
        <button onClick={() => setOpen(true)}>Details</button>
        <button>Elsewhere</button>
        <BottomDrawer open={open} onClose={() => setOpen(false)} title="Task">
          Content
        </BottomDrawer>
      </>
    );
  }

  it('takes focus when the user opens it and gives it back on Esc', async () => {
    const { container } = render(<Page />);
    await userEvent.click(screen.getByRole('button', { name: 'Details' }));
    expect(screen.getByRole('region', { name: 'Task' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Task' })).toHaveFocus();
    await expectNoAxeViolations(container);
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('region', { name: 'Task' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Details' })).toHaveFocus();
  });

  it('leaves focus alone when the page starts with it open', () => {
    render(<Page initial />);
    expect(document.body).toHaveFocus();
  });

  it('changes height with the keyboard, within limits', async () => {
    render(<Page initial />);
    const handle = screen.getByRole('separator', { name: 'Height of Task' });
    handle.focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(handle).toHaveAttribute('aria-valuenow', '45');
    await userEvent.keyboard('{End}{ArrowUp}');
    expect(handle).toHaveAttribute('aria-valuenow', '75');
    await userEvent.keyboard('{Home}{ArrowDown}');
    expect(handle).toHaveAttribute('aria-valuenow', '15');
  });

  it('collapses to its header', async () => {
    const { container } = render(<Page initial />);
    await userEvent.click(screen.getByRole('button', { name: 'Collapse Task' }));
    expect(screen.getByText('Content')).not.toBeVisible();
    expect(screen.queryByRole('separator')).toBeNull();
    expect(screen.getByRole('button', { name: 'Expand Task' })).toHaveAttribute('aria-expanded', 'false');
    await expectNoAxeViolations(container);
  });
});

describe('CMP-056 Event timeline', () => {
  it('groups events by day, says the status and shows details on request', async () => {
    const { container } = render(
      <EventTimeline
        label="History"
        events={[
          { id: 'a', day: '15 December', time: '09:12', title: 'Alert raised', status: 'error', details: 'Process: sample.exe' },
          { id: 'b', day: '15 December', time: '09:14', title: 'Assigned' },
          { id: 'c', day: '16 December', time: '10:20', title: 'Closed', status: 'success' },
        ]}
      />,
    );
    expect(screen.getAllByRole('list')).toHaveLength(2);
    const first = within(screen.getByRole('list', { name: '15 December' })).getAllByRole('listitem');
    expect(first).toHaveLength(2);
    expect(first[0]).toHaveTextContent('Error');
    const toggle = screen.getByRole('button', { name: 'Show details Alert raised' });
    expect(screen.getByText('Process: sample.exe')).not.toBeVisible();
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Process: sample.exe')).toBeVisible();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-057 Gantt schedule', () => {
  const tasks: ScheduleTask[] = [
    { id: 'g', name: 'Upgrade' },
    { id: 'a', parentId: 'g', name: 'Export', start: '2026-12-07', end: '2026-12-08', progress: 100, status: 'done' },
    { id: 'b', parentId: 'g', name: 'Install', start: '2026-12-09', end: '2026-12-11', status: 'late', dependsOn: ['a'] },
    { id: 'm', name: 'Go live', start: '2026-12-31', milestone: true, dependsOn: ['b'] },
  ];

  it('gives the dates, the status and the order as text', async () => {
    const { container } = render(<Schedule label="Plan" tasks={tasks} today="2026-12-10" />);
    expect(screen.getByRole('treegrid', { name: 'Plan' })).toHaveAccessibleDescription('3 tasks, 7 Dec to 31 Dec 2026, 1 late. Today is 10 Dec.');
    const rows = screen.getAllByRole('row').slice(1);
    expect(rows).toHaveLength(4);
    expect(rows[0]).toHaveTextContent('7 Dec to 11 Dec');
    expect(rows[2]).toHaveTextContent('Late, Starts after Export');
    expect(rows[3]).toHaveTextContent('31 Dec');
    expect(rows[3]).toHaveTextContent('Milestone');
    await expectNoAxeViolations(container);
  });

  it('places bars on the calendar, with the last day included', () => {
    const { container } = render(<Schedule label="Plan" tasks={[{ id: 'a', name: 'A', start: '2026-12-07', end: '2026-12-13' }, { id: 'b', name: 'B', start: '2026-12-14', end: '2026-12-20' }]} today="2026-12-10" />);
    const bars = [...container.querySelectorAll<HTMLElement>('[data-mark]')];
    expect(bars.map((b) => [b.style.insetInlineStart, b.style.inlineSize])).toEqual([['0%', '50%'], ['50%', '50%']]);
  });

  it('moves, collapses and selects with the keyboard', async () => {
    const onSelect = vi.fn();
    render(<Schedule label="Plan" tasks={tasks} today="2026-12-10" onSelect={onSelect} />);
    const row = (name: RegExp) => screen.getByRole('row', { name });
    row(/Upgrade/).focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    expect(row(/^Install/)).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onSelect).toHaveBeenLastCalledWith(tasks[2]);
    await userEvent.keyboard('{ArrowLeft}');
    expect(row(/Upgrade/)).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(row(/Upgrade/)).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('row', { name: /^Install/ })).toBeNull();
    await userEvent.keyboard('{End}');
    expect(row(/Go live/)).toHaveFocus();
  });

  it('shows a schedule without tasks', async () => {
    const { container } = render(<Schedule label="Plan" tasks={[]} today="2026-12-10" />);
    expect(screen.getByRole('treegrid')).toHaveAccessibleDescription(/0 tasks/);
    await expectNoAxeViolations(container);
  });
});
