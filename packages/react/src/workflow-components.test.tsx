import { useState } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { preview_SideNav as SideNav, preview_Tabs as Tabs } from './index';
import { preview_Avatar as Avatar, preview_AvatarGroup as AvatarGroup, preview_ConditionBuilder as ConditionBuilder, preview_countIncomplete as countIncomplete, preview_CountBadge as CountBadge, preview_DateTimePicker as DateTimePicker, preview_describeConditions as describeConditions, preview_DocumentViewer as DocumentViewer, preview_GeoMap as GeoMap, preview_GuidedTip as GuidedTip, preview_Person as Person, preview_SankeyChart as SankeyChart, preview_SetupChecklist as SetupChecklist, preview_TimePicker as TimePicker, preview_Toolbar as Toolbar, type ConditionField, type ConditionGroup, type ToolbarItem, type ViewerFile } from './index';
import { expectNoAxeViolations } from './test-utils';

describe('CMP-058 Condition builder', () => {
  const fields: ConditionField[] = [
    { id: 'severity', label: 'Severity', type: 'select', options: [{ value: 'high', label: 'High' }, { value: 'low', label: 'Low' }] },
    { id: 'host', label: 'Host', type: 'text' },
    { id: 'cpu', label: 'CPU', type: 'number', unit: '%' },
  ];
  const start: ConditionGroup = { id: 'root', match: 'all', conditions: [{ id: 'a', field: 'host', operator: 'contains', value: 'db' }] };
  function Demo({ initial = start, report, ...rest }: { initial?: ConditionGroup; report?: (v: ConditionGroup) => void; showErrors?: boolean }) {
    const [value, setValue] = useState(initial);
    return <ConditionBuilder label="Create an alert when" fields={fields} value={value} onChange={(v) => { setValue(v); report?.(v); }} {...rest} />;
  }

  it('adds, changes and removes conditions, and moves focus to the next place', async () => {
    const user = userEvent.setup();
    const report = vi.fn();
    const { container } = render(<Demo report={report} />);
    await user.click(screen.getByRole('button', { name: 'Add condition' }));
    const second = screen.getByRole('group', { name: 'Condition 2' });
    expect(within(second).getByLabelText('Field')).toHaveFocus();
    await user.selectOptions(within(second).getByLabelText('Field'), 'cpu');
    await user.type(within(second).getByLabelText('Value (%)'), '90');
    await user.tab();
    expect(screen.getByRole('status')).toHaveTextContent('Host contains "db" and CPU is more than 90%');
    await expectNoAxeViolations(container);
    await user.click(screen.getByRole('button', { name: 'Remove condition 1' }));
    expect(screen.getByRole('button', { name: 'Add condition' })).toHaveFocus();
    expect(report).toHaveBeenLastCalledWith({ id: 'root', match: 'all', conditions: [{ id: expect.any(String), field: 'cpu', operator: 'gt', value: 90 }] });
  });

  it('nests a group and allows no group inside it by default', async () => {
    const user = userEvent.setup();
    render(<Demo />);
    await user.click(screen.getByRole('button', { name: 'Add group' }));
    const group = screen.getByRole('group', { name: 'Group 2' });
    expect(within(group).getByLabelText('Match')).toHaveValue('any');
    expect(within(group).getByRole('group', { name: 'Condition 2.1' })).toBeVisible();
    expect(screen.getAllByRole('button', { name: 'Add group' })).toHaveLength(1);
    await user.click(within(group).getByRole('button', { name: 'Remove group 2' }));
    expect(screen.queryByRole('group', { name: 'Group 2' })).toBeNull();
  });

  it('keeps one value when the operator changes to a list and back', async () => {
    const user = userEvent.setup();
    const report = vi.fn();
    render(<Demo report={report} initial={{ id: 'root', match: 'all', conditions: [{ id: 'a', field: 'severity', operator: 'is', value: 'high' }] }} />);
    await user.selectOptions(screen.getByLabelText('Operator'), 'any-of');
    expect(report.mock.lastCall![0].conditions[0].value).toEqual(['high']);
    await user.selectOptions(screen.getByLabelText('Operator'), 'is-not');
    expect(report.mock.lastCall![0].conditions[0].value).toBe('high');
  });

  it('reports conditions without a value, and shows them only when asked', () => {
    const open: ConditionGroup = { id: 'root', match: 'any', conditions: [{ id: 'a', field: 'host', operator: 'is', value: ' ' }, { id: 'g', match: 'all', conditions: [{ id: 'b', field: 'severity', operator: 'any-of', value: [] }, { id: 'c', field: 'host', operator: 'is-empty', value: null }] }] };
    expect(countIncomplete(open)).toBe(2);
    expect(describeConditions(open, fields)).toBe('Host is (no value) or (Severity is any of (no value) and Host is empty)');
    const { rerender } = render(<Demo initial={open} />);
    expect(screen.queryByRole('alert')).toBeNull();
    rerender(<Demo initial={open} showErrors />);
    expect(screen.getAllByRole('alert').map((e) => e.textContent)).toEqual(['Enter a value', 'Choose a value']);
  });
});

describe('CMP-059 Time picker', () => {
  it.each([
    ['9', '09:00'],
    ['930', '09:30'],
    ['14.05', '14:05'],
    ['2:30 pm', '14:30'],
    ['12 am', '00:00'],
  ])('reads %s as %s', async (typed, value) => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TimePicker label="Start" onChange={onChange} />);
    await user.type(screen.getByRole('combobox', { name: 'Start' }), typed);
    await user.tab();
    expect(onChange).toHaveBeenCalledWith(value);
    expect(screen.getByRole('combobox')).toHaveValue(value);
  });

  it('opens the list at the current time and picks with the keyboard', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(<TimePicker label="Start" defaultValue="14:10" onChange={onChange} />);
    const input = screen.getByRole('combobox');
    await user.click(input);
    await user.keyboard('{ArrowDown}');
    expect(document.getElementById(input.getAttribute('aria-activedescendant')!)).toHaveTextContent('14:30');
    await expectNoAxeViolations(container);
    await user.keyboard('{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenCalledWith('15:00');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('keeps a typed time that is not valid and says what is allowed', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TimePicker label="Start" min="20:00" max="23:00" onChange={onChange} />);
    const input = screen.getByRole('combobox');
    await user.type(input, '25:00');
    await user.tab();
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a time as HH:MM, such as 14:30');
    await user.clear(input);
    await user.type(input, '19:00');
    await user.tab();
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a time from 20:00 to 23:00');
    expect(input).toHaveValue('19:00');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('writes 12 hours where the locale does, and reports 24 hours', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TimePicker label="Start" locale="en-US" defaultValue="14:30" onChange={onChange} />);
    const input = screen.getByRole('combobox');
    expect(input).toHaveValue('02:30 PM');
    await user.clear(input);
    await user.type(input, '3 pm');
    await user.tab();
    expect(onChange).toHaveBeenCalledWith('15:00');
    expect(input).toHaveValue('03:00 PM');
  });

  it('joins a date and a time, and checks both limits', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(<DateTimePicker label="Mute until" min="2026-12-20T14:00" onChange={onChange} today="2026-12-20" />);
    expect(screen.getByRole('group', { name: 'Mute until' })).toBeVisible();
    const [date, time] = container.querySelectorAll('input');
    await user.type(date, '2026-12-20');
    await user.type(time, '13:00');
    await user.tab();
    expect(screen.getByRole('alert')).toHaveTextContent('Enter 20 December 2026, 14:00 or later');
    expect(onChange).not.toHaveBeenCalled();
    await user.clear(time);
    await user.type(time, '15:30');
    await user.tab();
    expect(onChange).toHaveBeenLastCalledWith('2026-12-20T15:30');
    await expectNoAxeViolations(container);
    await user.clear(time);
    await user.tab();
    await user.tab();
    expect(onChange).toHaveBeenLastCalledWith('');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a time');
  });
});

describe('CMP-060 Avatar and person', () => {
  it('names the avatar, and shows initials when a photo does not load', () => {
    const { container } = render(<Avatar name="Rina Hartono (sample)" src="photo.png" />);
    fireEvent.error(container.querySelector('img')!);
    expect(screen.getByRole('img', { name: 'Rina Hartono (sample)' })).toHaveTextContent('RH');
  });

  it('fills the initials in neutral, purple or gold', async () => {
    const { container } = render(<><Avatar name="Rina Hartono (sample)" /><Avatar name="Budi Santoso (sample)" color="purple" /><Avatar name="Maya Putri (sample)" color="gold" /><Avatar color="gold" /></>);
    const [neutral, purple, gold, unassigned] = screen.getAllByRole('img');
    expect(neutral.className).not.toMatch(/purple|gold/);
    expect(purple).toHaveClass('dt--avatar--purple');
    expect(gold).toHaveClass('dt--avatar--gold');
    expect(unassigned).not.toHaveClass('dt--avatar--gold');
    await expectNoAxeViolations(container);
  });

  it('reads the name of a person once, and says when nobody is assigned', async () => {
    const { container } = render(<><Person name="Rina Hartono (sample)" detail="Analyst" /><Person /></>);
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('Rina Hartono (sample)')).toBeVisible();
    expect(screen.getByText('Unassigned')).toBeVisible();
    await expectNoAxeViolations(container);
  });

  it('lists everyone of a group', async () => {
    const user = userEvent.setup();
    const { container } = render(<AvatarGroup label="Assigned to 1042" max={2} people={['Ani A', 'Budi B', 'Cici C', 'Dedi D'].map((name) => ({ name }))} />);
    const more = screen.getByRole('button', { name: '2 more, show all 4' });
    await user.click(more);
    expect(within(screen.getByRole('list', { name: 'Assigned to 1042' })).getAllByRole('listitem')).toHaveLength(4);
    await expectNoAxeViolations(container);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('list')).toBeNull();
    expect(more).toHaveFocus();
  });
});

describe('CMP-061 Toolbar', () => {
  const items = (onSelect = vi.fn()): ToolbarItem[] => [
    { id: 'new', label: 'New', onSelect },
    { id: 'edit', label: 'Edit', onSelect, disabled: true },
    { id: 'muted', label: 'Muted', onSelect, pressed: true },
    { id: 'export', label: 'Export', onSelect, divider: true },
  ];

  it('is one tab stop, and the arrow keys skip disabled items', async () => {
    const user = userEvent.setup();
    const { container } = render(<Toolbar label="Rules" items={items()} />);
    await user.tab();
    expect(screen.getByRole('button', { name: 'New' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'Muted' })).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Muted' })).toHaveAttribute('aria-pressed', 'true');
    await user.keyboard('{End}{ArrowRight}');
    expect(screen.getByRole('button', { name: 'New' })).toHaveFocus();
    await user.tab();
    expect(document.body).toHaveFocus();
    await expectNoAxeViolations(container);
  });

  it('moves items that do not fit into a menu', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const width = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(250);
    const item = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100);
    const high = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(40);
    render(<Toolbar label="Rules" items={items(onSelect)} />);
    await user.click(screen.getByRole('button', { name: 'More actions' }));
    const menu = screen.getByRole('menu');
    expect(within(menu).getByRole('menuitemcheckbox', { name: 'Muted' })).toBeChecked();
    await user.click(within(menu).getByRole('menuitem', { name: 'Export' }));
    expect(onSelect).toHaveBeenCalledOnce();
    [width, item, high].forEach((s) => s.mockRestore());
  });
});

describe('CMP-062 Geographic map', () => {
  it('reads a location with its status and value, and lists all of them in the table', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const { container } = render(
      <GeoMap
        title="Sites"
        summary="Makassar is down."
        area="southeast-asia"
        valueTitle="Alerts"
        onSelect={onSelect}
        locations={[
          { id: 'jkt', label: 'Jakarta', latitude: -6.2, longitude: 106.8, value: 3, status: 'success' },
          { id: 'mks', label: 'Makassar', latitude: -5.1, longitude: 119.4, value: 12, status: 'error' },
          { id: 'syd', label: 'Sydney', latitude: -33.9, longitude: 151.2, value: 1, status: 'success' },
        ]}
      />,
    );
    const map = screen.getByRole('img', { name: 'Sites' });
    map.focus();
    await user.keyboard('{ArrowRight}');
    expect(container.querySelector('[aria-live]')).toHaveTextContent('Makassar, Down, Alerts: 12');
    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'mks' }));
    expect(screen.getByText('1 location is outside this map. The table lists it.')).toBeVisible();
    await expectNoAxeViolations(container);
    await user.click(screen.getByRole('button', { name: 'View as table' }));
    expect(within(screen.getByRole('table')).getByText('Sydney')).toBeVisible();
  });
});

describe('CMP-063 Sankey chart', () => {
  const nodes = [{ id: 'a', label: 'Office' }, { id: 'b', label: 'Firewall' }, { id: 'c', label: 'Cloud' }];

  it('reads the flows of a node, and shows the flows as a table', async () => {
    const user = userEvent.setup();
    const { container } = render(<SankeyChart title="Traffic" summary="Sample" valueTitle="GB" nodes={nodes} flows={[{ from: 'a', to: 'b', value: 30 }, { from: 'b', to: 'c', value: 20 }]} />);
    screen.getByRole('img', { name: 'Traffic' }).focus();
    await user.keyboard('{ArrowRight}{ArrowRight}');
    expect(container.querySelector('[aria-live]')).toHaveTextContent('Firewall, 30. From Office: 30. To Cloud: 20');
    await expectNoAxeViolations(container);
    await user.click(screen.getByRole('button', { name: 'View as table' }));
    expect(screen.getAllByRole('row')).toHaveLength(3);
  });

  it('renders a loop and an unknown node without failing', () => {
    render(<SankeyChart title="Traffic" summary="Sample" valueTitle="GB" nodes={nodes} flows={[{ from: 'a', to: 'b', value: 1 }, { from: 'b', to: 'a', value: 1 }, { from: 'a', to: 'x', value: 5 }]} />);
    expect(screen.getByRole('img', { name: 'Traffic' })).toBeVisible();
  });
});

describe('CMP-064 Setup checklist', () => {
  const step = (id: string, done: boolean) => ({ id, title: `Step ${id}`, done, description: `About ${id}` });

  it('opens the next step, and the one after it when the step is done', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    const { container, rerender } = render(<SetupChecklist title="Set up" steps={[step('a', true), step('b', false), step('c', false)]} onDismiss={onDismiss} />);
    expect(screen.getByRole('progressbar', { name: '1 of 3 steps complete' })).toBeVisible();
    expect(screen.getByRole('button', { name: /Step b, not complete/ })).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('button', { name: /Step a, complete/ }));
    expect(screen.getByText('About a')).toBeVisible();
    expect(screen.getByText('About b')).not.toBeVisible();
    await expectNoAxeViolations(container);
    rerender(<SetupChecklist title="Set up" steps={[step('a', true), step('b', true), step('c', false)]} onDismiss={onDismiss} />);
    expect(screen.getByText('About c')).toBeVisible();
    rerender(<SetupChecklist title="Set up" steps={[step('a', true), step('b', true), step('c', true)]} onDismiss={onDismiss} completeText="Ready" />);
    expect(screen.getByText('Ready')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Hide Set up' }));
    expect(onDismiss).toHaveBeenCalledOnce();
  });
});

describe('CMP-065 Guided tip', () => {
  function Demo({ onClose = () => {} }: { onClose?: (reason: string) => void }) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button id="start" onClick={() => setOpen(true)}>Show tips</button>
        <GuidedTip open={open} onClose={(r) => { setOpen(false); onClose(r); }} steps={[{ target: 'start', title: 'First', text: 'One' }, { target: 'missing', title: 'Second', text: 'Two' }]} />
      </>
    );
  }

  it('moves focus into every step and returns it at the end', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const { baseElement } = render(<Demo onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: 'Show tips' }));
    expect(screen.getByRole('dialog', { name: 'First' })).toHaveFocus();
    expect(screen.getByText('1 of 2')).toBeVisible();
    await expectNoAxeViolations(baseElement as HTMLElement);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByRole('dialog', { name: 'Second' })).toHaveFocus();
    await user.click(screen.getByRole('button', { name: 'Done' }));
    expect(onClose).toHaveBeenCalledWith('done');
    expect(screen.getByRole('button', { name: 'Show tips' })).toHaveFocus();
  });

  it('closes with Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Demo onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: 'Show tips' }));
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledWith('dismissed');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('CMP-066 Document viewer', () => {
  const files: ViewerFile[] = [
    { id: 'a', name: 'drawing.png', type: 'image', src: 'drawing.png', alt: 'Network drawing', size: 2048 },
    { id: 'b', name: 'page.html', type: 'text', text: '<b id="injected">bold</b>' },
    { id: 'c', name: 'capture.pcap', type: 'other', src: 'capture.pcap' },
  ];

  it('shows text as text, and offers a download when there is no preview', async () => {
    const user = userEvent.setup();
    const { container } = render(<DocumentViewer label="Attachments" files={files} />);
    await user.click(screen.getByRole('button', { name: 'Next file' }));
    expect(screen.getByRole('region', { name: 'page.html' })).toHaveTextContent('<b id="injected">bold</b>');
    expect(container.querySelector('#injected')).toBeNull();
    await user.click(screen.getByRole('button', { name: /capture\.pcap/ }));
    expect(screen.getByText('This type of file has no preview.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Download capture.pcap' })).toHaveAttribute('download', 'capture.pcap');
    await expectNoAxeViolations(container);
  });

  it('zooms an image with the buttons and the keyboard', async () => {
    const user = userEvent.setup();
    render(<DocumentViewer label="Attachments" files={files} />);
    const image = screen.getByAltText('Network drawing');
    Object.defineProperty(image, 'naturalWidth', { value: 400 });
    expect(screen.getByRole('button', { name: 'Zoom in' })).toBeDisabled();
    fireEvent.load(image);
    await user.click(screen.getByRole('button', { name: 'Zoom in' }));
    expect(image).toHaveStyle({ inlineSize: '600px' });
    screen.getByRole('region', { name: 'drawing.png' }).focus();
    await user.keyboard('-');
    expect(screen.getByRole('button', { name: 'Zoom 100%. Fit to width' })).toBeVisible();
    await user.keyboard('0');
    expect(screen.getByRole('button', { name: 'Fit to width, on' })).toBeVisible();
  });

  it('says when an image cannot be shown', () => {
    render(<DocumentViewer label="Attachments" files={files.slice(0, 1)} />);
    fireEvent.error(screen.getByAltText('Network drawing'));
    expect(screen.getByRole('status')).toHaveTextContent('drawing.png could not be shown.');
  });
});

describe('CMP-067 Count badge', () => {
  it('shows a short number and reads the exact one', () => {
    const { container, rerender } = render(<CountBadge count={1204} label="open alerts" />);
    expect(screen.getByText('99+')).toBeVisible();
    expect(screen.getByText('1,204 open alerts')).toBeInTheDocument();
    rerender(<CountBadge count={0} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('is part of the name of a tab and of a navigation link', async () => {
    const { container } = render(
      <>
        <Tabs label="Alerts" tabs={[{ id: 'a', label: 'Open', count: 128, countLabel: 'alerts', content: 'A' }, { id: 'b', label: 'Closed', content: 'B' }]} />
        <SideNav label="Main" items={[{ label: 'Incidents', href: '#i', count: 2, countLabel: 'open' }]} />
      </>,
    );
    expect(screen.getByRole('tab', { name: 'Open, 128 alerts' })).toBeVisible();
    expect(screen.getByRole('link', { name: /Incidents\s*, 2 open/, hidden: true })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});
