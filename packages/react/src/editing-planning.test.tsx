import { useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { preview_EditInPlace as EditInPlace, preview_EventCalendar as EventCalendar, preview_SplitButton as SplitButton, preview_Treemap as Treemap, type CalendarEvent, type EditInPlaceProps } from './index';
import { expectNoAxeViolations } from './test-utils';

describe('CMP-068 Split button', () => {
  const items = (copy = vi.fn()) => [{ label: 'Save as a copy', onSelect: copy }, { label: 'Save as a template', disabled: true }];

  it('runs the main action, and a variant from the menu', async () => {
    const user = userEvent.setup();
    const save = vi.fn();
    const copy = vi.fn();
    const { container } = render(<SplitButton label="Save rule" onClick={save} items={items(copy)} />);
    await user.click(screen.getByRole('button', { name: 'Save rule' }));
    expect(save).toHaveBeenCalledTimes(1);
    const toggle = screen.getByRole('button', { name: 'More options for Save rule' });
    await user.click(toggle);
    expect(screen.getByRole('menuitem', { name: 'Save as a copy' })).toHaveFocus();
    await expectNoAxeViolations(container);
    await user.keyboard('{Enter}');
    expect(copy).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledTimes(1);
    expect(toggle).toHaveFocus();
  });

  it('opens the menu to the other side when it would leave the window', async () => {
    const user = userEvent.setup();
    const box = vi.spyOn(HTMLUListElement.prototype, 'getBoundingClientRect').mockReturnValue({ left: -40, right: 150, width: 190 } as DOMRect);
    render(<SplitButton label="Save rule" onClick={() => {}} items={items()} />);
    await user.click(screen.getByRole('button', { name: 'More options for Save rule' }));
    expect(screen.getByRole('menu')).toHaveClass('dt--floating--start');
    box.mockRestore();
  });

  it('blocks both buttons while it is disabled, and the menu while it is loading', () => {
    const { rerender } = render(<SplitButton label="Save rule" onClick={() => {}} items={items()} disabled />);
    for (const b of screen.getAllByRole('button')) expect(b).toBeDisabled();
    rerender(<SplitButton label="Save rule" onClick={() => {}} items={items()} loading loadingText="Saving" />);
    expect(screen.getByRole('button', { name: 'More options for Save rule' })).toBeDisabled();
    expect(screen.getByText('Saving')).toBeInTheDocument();
  });
});

describe('CMP-069 Edit in place', () => {
  function Demo({ report, ...props }: Partial<EditInPlaceProps> & { report?: (v: string) => void }) {
    const [value, setValue] = useState(props.value ?? 'First title');
    return (
      <>
        <EditInPlace label="Incident title" {...props} value={value} onSave={props.onSave ?? ((v) => { setValue(v); report?.(v); })} />
        <button type="button">Elsewhere</button>
      </>
    );
  }
  const open = (user: ReturnType<typeof userEvent.setup>) => user.click(screen.getByRole('button', { name: /edit Incident title/ }));

  it('saves with Enter and returns focus', async () => {
    const user = userEvent.setup();
    const report = vi.fn();
    const { container } = render(<Demo report={report} />);
    await expectNoAxeViolations(container);
    await open(user);
    const field = screen.getByRole('textbox', { name: 'Incident title' });
    expect(field).toHaveFocus();
    await expectNoAxeViolations(container);
    await user.clear(field);
    await user.type(field, ' Second title {Enter}');
    expect(report.mock.calls).toEqual([['Second title']]);
    expect(screen.getByRole('button', { name: 'Second title, edit Incident title' })).toHaveFocus();
    expect(screen.getByRole('status')).toHaveTextContent('Incident title saved');
  });

  it('keeps the old value with Esc and with Cancel', async () => {
    const user = userEvent.setup();
    const report = vi.fn();
    render(<Demo report={report} />);
    await open(user);
    await user.keyboard('x{Escape}');
    await open(user);
    expect(screen.getByRole('textbox')).toHaveValue('First title');
    await user.keyboard('x');
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(report).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'First title, edit Incident title' })).toHaveFocus();
  });

  it('saves once when the user leaves the field, and does not take focus back', async () => {
    const user = userEvent.setup();
    const report = vi.fn();
    render(<Demo report={report} />);
    await open(user);
    await user.keyboard('New');
    await user.click(screen.getByRole('button', { name: 'Elsewhere' }));
    expect(report.mock.calls).toEqual([['New']]);
    expect(screen.getByRole('button', { name: 'Elsewhere' })).toHaveFocus();
  });

  it('stays open with the typed text when the value is not valid or the save fails', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Demo validate={(v) => (v ? undefined : 'Enter a title')} />);
    await open(user);
    await user.clear(screen.getByRole('textbox'));
    await user.keyboard('{Enter}');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a title');
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Enter a title');
    unmount();
    render(<Demo onSave={() => Promise.reject(new Error('offline'))} />);
    await open(user);
    await user.keyboard('New{Enter}');
    expect(await screen.findByRole('alert')).toHaveTextContent('The change was not saved. Try again.');
    expect(screen.getByRole('textbox')).toHaveValue('New');
  });

  it('starts a new line with Enter in several lines, and saves with Ctrl and Enter', async () => {
    const user = userEvent.setup();
    const report = vi.fn();
    render(<Demo multiline value="One" report={report} />);
    await open(user);
    await user.type(screen.getByRole('textbox'), '{Enter}Two');
    expect(report).not.toHaveBeenCalled();
    await user.keyboard('{Control>}{Enter}{/Control}');
    expect(report).toHaveBeenCalledWith('One\nTwo');
  });

  it('shows plain text when it is read-only', () => {
    render(<EditInPlace label="Source" value="Endpoint agent" onSave={() => {}} readOnly showLabel />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Source')).toBeVisible();
  });
});

describe('CMP-070 Treemap', () => {
  const base = { title: 'Storage by source', summary: 'Firewall logs take the most.', valueTitle: 'Volume (GB)' };
  const items = [{ id: 'dns', label: 'DNS', value: 25 }, { id: 'fw', label: 'Firewall', value: 70 }, { id: 'dhcp', label: 'DHCP', value: 5 }, { id: 'none', label: 'Empty', value: 0 }];

  it('moves from the largest item to the smallest and opens one with Enter', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const { container } = render(<Treemap {...base} items={items} onSelect={onSelect} />);
    await expectNoAxeViolations(container);
    const plot = screen.getByRole('img', { name: 'Storage by source' });
    expect(plot).toHaveAccessibleDescription('Firewall logs take the most.');
    plot.focus();
    await user.keyboard('{ArrowRight}');
    expect(container.querySelector('[aria-live]')).toHaveTextContent('Firewall, 70, 70% of the total');
    await user.keyboard('{End}');
    expect(container.querySelector('[aria-live]')).toHaveTextContent('DHCP, 5, 5% of the total');
    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledWith({ id: 'dhcp', label: 'DHCP', value: 5 });
  });

  it('gives every item an area in proportion to its value, inside the plot', () => {
    const { container } = render(<Treemap {...base} items={items} height={200} />);
    const boxes = [...container.querySelectorAll<HTMLElement>('.dt--treemap__cell')].map((c) => ['insetInlineStart', 'insetBlockStart', 'inlineSize', 'blockSize'].map((k) => parseFloat(c.style[k as 'inlineSize'])));
    expect(boxes).toHaveLength(3);
    const area = boxes.map(([, , w, h]) => (w * h) / (640 * 200));
    expect(area[0]).toBeCloseTo(0.7);
    expect(area[1]).toBeCloseTo(0.25);
    for (const [x, y, w, h] of boxes) {
      expect(x + w).toBeLessThanOrEqual(640.01);
      expect(y + h).toBeLessThanOrEqual(200.01);
    }
  });

  it('shows every item in the table, with its group', async () => {
    const user = userEvent.setup();
    render(<Treemap {...base} groups={[{ id: 'a', label: 'Site A', items }, { id: 'b', label: 'Site B', items: [{ id: 'fw', label: 'Firewall', value: 100 }] }]} groupTitle="Site" itemTitle="Source" />);
    await user.click(screen.getByRole('button', { name: 'View as table' }));
    expect(screen.getAllByRole('row')).toHaveLength(6);
    const last = screen.getAllByRole('row').at(-1)!;
    expect(within(last).getAllByRole('cell').map((c) => c.textContent)).toEqual(['Site B', 'Firewall', '100', '50%']);
  });
});

describe('CMP-071 Event calendar', () => {
  const events: CalendarEvent[] = [
    { id: 'long', title: 'Firewall upgrade', start: '2026-12-10', end: '2026-12-15', category: 'change' },
    { id: 'night', title: 'Database switch', start: '2026-12-15T21:00', end: '2026-12-16T00:00', category: 'change' },
    { id: 'm', title: 'Review', start: '2026-12-15T09:00', end: '2026-12-15T10:00' },
    { id: 'n', title: 'Report', start: '2026-12-15T11:00' },
    { id: 'jan', title: 'January work', start: '2027-01-20' },
  ];
  const base = { label: 'Change calendar', events, today: '2026-12-15', categories: [{ id: 'change', label: 'Change' }] };
  const day = (name: RegExp) => screen.getByRole('gridcell', { name });

  it('shows the month with the number of events on each day', async () => {
    const { container } = render(<EventCalendar {...base} onSelect={() => {}} />);
    expect(screen.getByRole('grid', { name: 'December 2026' })).toBeVisible();
    expect(day(/^Tuesday,? 15 December 2026, 4 events/)).toHaveAttribute('aria-current', 'date');
    // It ends at midnight, so it is not on the next day.
    expect(day(/^Wednesday,? 16 December 2026, no events/)).toBeVisible();
    // One button in each week that the event takes.
    expect(screen.getAllByRole('button', { name: /Firewall upgrade, 10 December 2026 to 15 December 2026, Change/ })).toHaveLength(2);
    await expectNoAxeViolations(container);
  });

  it('moves by day, week and month, and has one stop in the tab order', async () => {
    const user = userEvent.setup();
    const onDateChange = vi.fn();
    render(<EventCalendar {...base} onSelect={() => {}} onDateChange={onDateChange} />);
    day(/^\w+,? 15 December/).focus();
    await user.keyboard('{ArrowRight}');
    expect(day(/^\w+,? 16 December/)).toHaveFocus();
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
    expect(day(/^\w+,? 6 January/)).toHaveFocus();
    expect(screen.getByRole('grid', { name: 'January 2027' })).toBeVisible();
    await user.keyboard('{PageUp}{Home}');
    expect(onDateChange).toHaveBeenLastCalledWith('2026-11-30');
    expect(screen.getAllByRole('gridcell').filter((c) => c.tabIndex === 0)).toHaveLength(1);
  });

  it('keeps the last day of a shorter month', async () => {
    const user = userEvent.setup();
    const onDateChange = vi.fn();
    render(<EventCalendar {...base} defaultDate="2027-01-31" onDateChange={onDateChange} />);
    await user.click(screen.getByRole('button', { name: 'Next month' }));
    expect(onDateChange).toHaveBeenLastCalledWith('2027-02-28');
  });

  it('goes from a day to its events with Enter, and back with Esc', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<EventCalendar {...base} onSelect={onSelect} />);
    day(/^\w+,? 15 December/).focus();
    await user.keyboard('{Enter}');
    // The event that started earlier is also an event of this day.
    expect(document.activeElement).toHaveTextContent('Firewall upgrade');
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toHaveTextContent('09:00 Review');
    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledWith(events[2]);
    await user.keyboard('{Escape}');
    expect(day(/^\w+,? 15 December/)).toHaveFocus();
  });

  it('shows the other events of a full day in a dialog', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const { container } = render(<EventCalendar {...base} onSelect={onSelect} />);
    const more = screen.getByRole('button', { name: '1 more on 15 December 2026' });
    await user.click(more);
    const dialog = screen.getByRole('dialog', { name: /15 December 2026/ });
    expect(dialog).toHaveFocus();
    expect(within(dialog).getAllByRole('button')).toHaveLength(4);
    await expectNoAxeViolations(container);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(more).toHaveFocus();
    await user.click(more);
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: /Database switch/ }));
    expect(onSelect).toHaveBeenCalledWith(events[1]);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('shows a week and a list, and says when there are no events', async () => {
    const user = userEvent.setup();
    const { container } = render(<EventCalendar {...base} onSelect={() => {}} />);
    await user.click(screen.getByRole('button', { name: 'Week' }));
    expect(screen.getByRole('grid', { name: '14 December 2026 to 20 December 2026' })).toBeVisible();
    expect(screen.getAllByRole('gridcell')).toHaveLength(7);
    expect(screen.queryByRole('button', { name: /more on/ })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'List' }));
    const list = screen.getByRole('list', { name: /15 December 2026, today/ });
    expect(within(list).getAllByRole('button').map((b) => b.textContent)).toEqual(['09:00 to 10:00 Review ', '11:00 Report ', '21:00 to 00:00 Database switch Change']);
    await expectNoAxeViolations(container);
    await user.click(screen.getByRole('button', { name: 'Previous month' }));
    expect(screen.getByText('No events in November 2026.')).toBeVisible();
  });

  it('follows the locale for the first day of the week and the time', () => {
    render(<EventCalendar {...base} locale="en-US" onSelect={() => {}} />);
    expect(screen.getAllByRole('columnheader')[0]).toHaveAccessibleName('Sunday');
    expect(screen.getByRole('button', { name: /^09:00 AM Review/ })).toBeInTheDocument();
  });

  it('shows events as text when they cannot be opened', () => {
    render(<EventCalendar {...base} />);
    expect(screen.queryByRole('button', { name: /Review/ })).toBeNull();
    expect(screen.getByText(/Review/)).toBeInTheDocument();
  });
});
