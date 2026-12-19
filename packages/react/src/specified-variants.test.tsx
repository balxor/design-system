import { useState } from 'react';
import { createEvent, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { HardDrive, LayoutDashboard, LayoutGrid, List } from '@balxor/icons';
import { preview_CommandPalette as CommandPalette, preview_ContentSwitcher as ContentSwitcher, preview_Search as Search, preview_SideNav as SideNav, preview_TextInput as TextInput } from './index';
import { preview_ClickableTile as ClickableTile, preview_ContextMenu as ContextMenu, preview_Dropdown as Dropdown, preview_ExpandableTile as ExpandableTile, preview_Loading as Loading, preview_OperationalTag as OperationalTag, preview_SelectableTag as SelectableTag, preview_TileGroup as TileGroup } from './index';
import { expectNoAxeViolations } from './test-utils';

describe('CMP-004 Text input, password', () => {
  it('shows and hides the value', async () => {
    const { container } = render(<TextInput label="Password" type="password" defaultValue="sample" />);
    const field = screen.getByLabelText('Password');
    expect(field).toHaveAttribute('type', 'password');
    await expectNoAxeViolations(container);
    await userEvent.click(screen.getByRole('button', { name: 'Show Password' }));
    expect(field).toHaveAttribute('type', 'text');
    expect(field).toHaveValue('sample');
    await userEvent.click(screen.getByRole('button', { name: 'Hide Password' }));
    expect(field).toHaveAttribute('type', 'password');
  });
});

describe('CMP-005 Dropdown', () => {
  const items = [
    { id: 'a', label: 'Service', description: 'Receives requests' },
    { id: 'b', label: 'Database', disabled: true },
    { id: 'c', label: 'Queue' },
    { id: 'd', label: 'Queue archive' },
  ];
  function Field({ onChange }: { onChange: (id: string) => void }) {
    const [value, setValue] = useState<string | null>(null);
    return <Dropdown label="Type" items={items} value={value} onChange={(id) => { setValue(id); onChange(id); }} />;
  }

  it('opens, skips disabled options and selects with the keyboard', async () => {
    const onChange = vi.fn();
    const { container } = render(<Field onChange={onChange} />);
    const box = screen.getByRole('combobox', { name: /Type/ });
    box.focus();
    await userEvent.keyboard(' ');
    expect(box).toHaveAttribute('aria-expanded', 'true');
    await expectNoAxeViolations(container);
    const options = screen.getAllByRole('option');
    expect(box).toHaveAttribute('aria-activedescendant', options[0].id);
    await userEvent.keyboard('{ArrowDown}');
    expect(box).toHaveAttribute('aria-activedescendant', options[2].id);
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledWith('c');
    expect(box).toHaveTextContent('Queue');
    expect(box).toHaveFocus();
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('finds an option by typing, also with a space, and Esc keeps the value', async () => {
    const onChange = vi.fn();
    render(<Field onChange={onChange} />);
    const box = screen.getByRole('combobox', { name: /Type/ });
    box.focus();
    await userEvent.keyboard('queue a');
    expect(box).toHaveAttribute('aria-activedescendant', screen.getAllByRole('option')[3].id);
    await userEvent.keyboard('{Escape}');
    expect(box).toHaveAttribute('aria-expanded', 'false');
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('CMP-009 Search, expandable', () => {
  it('opens into the field, and Esc clears, then closes and returns focus', async () => {
    const { container } = render(<Search label="Search alerts" expandable />);
    const button = screen.getByRole('button', { name: 'Search alerts' });
    expect(screen.queryByRole('searchbox')).toBeNull();
    await expectNoAxeViolations(container);
    await userEvent.click(button);
    const field = screen.getByRole('searchbox', { name: 'Search alerts' });
    expect(field).toHaveFocus();
    await userEvent.keyboard('host{Escape}');
    expect(field).toHaveValue('');
    expect(field).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Search alerts' })).toHaveFocus();
  });

  it('stays open while it has text', async () => {
    render(<Search label="Search alerts" expandable />);
    await userEvent.click(screen.getByRole('button', { name: 'Search alerts' }));
    await userEvent.keyboard('host');
    await userEvent.tab();
    await userEvent.tab();
    expect(screen.getByRole('searchbox')).toHaveValue('host');
    await userEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(screen.getByRole('searchbox')).toHaveFocus();
    await userEvent.tab();
    expect(screen.queryByRole('searchbox')).toBeNull();
  });
});

describe('CMP-011 Content switcher, icons', () => {
  it('names every segment by its label', async () => {
    const { container } = render(<ContentSwitcher iconOnly label="Layout" value="list" onChange={() => {}} options={[{ value: 'list', label: 'List', icon: List }, { value: 'grid', label: 'Grid', icon: LayoutGrid }]} />);
    expect(screen.getByRole('button', { name: 'List' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Grid' })).toHaveAttribute('aria-pressed', 'false');
    await expectNoAxeViolations(container);
  });
});

describe('CMP-014 Side navigation', () => {
  const items = [
    { label: 'Overview', href: '#overview', icon: LayoutDashboard, current: true },
    { label: 'Inventory', icon: HardDrive, items: [{ label: 'Hosts', href: '#hosts' }, { label: 'Devices', href: '#devices' }] },
  ];

  it('opens a group, collapses to a rail, and a group in the rail opens the navigation', async () => {
    const onRailChange = vi.fn();
    const { container } = render(<SideNav label="Security" items={items} collapsible onRailChange={onRailChange} />);
    const group = screen.getByRole('button', { name: 'Inventory' });
    expect(group).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('link', { name: 'Hosts' })).toBeNull();
    await userEvent.click(group);
    expect(screen.getByRole('link', { name: 'Hosts' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
    await userEvent.click(screen.getByRole('button', { name: 'Collapse navigation' }));
    expect(onRailChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole('link', { name: 'Overview' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Hosts' })).toBeNull();
    await expectNoAxeViolations(container);
    await userEvent.click(group);
    expect(onRailChange).toHaveBeenLastCalledWith(false);
    expect(screen.getByRole('link', { name: 'Hosts' })).toBeInTheDocument();
  });

  it('opens a group that holds the current page', () => {
    render(<SideNav label="Security" items={[{ label: 'Inventory', items: [{ label: 'Hosts', href: '#hosts', current: true }] }]} />);
    expect(screen.getByRole('link', { name: 'Hosts' })).toHaveAttribute('aria-current', 'page');
  });

  it('has a menu button for small screens, and Esc closes it and returns focus', async () => {
    render(<SideNav label="Security" items={items} />);
    const menu = screen.getByRole('button', { name: 'Menu' });
    await userEvent.click(menu);
    expect(menu).toHaveAttribute('aria-expanded', 'true');
    await userEvent.tab();
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    expect(menu).toHaveFocus();
  });
});

describe('CMP-016 Loading', () => {
  it('reports what is loading', async () => {
    const { container } = render(<Loading description="Loading incidents" cover="region" />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading incidents');
    await expectNoAxeViolations(container);
  });
});

describe('CMP-018 Tag variants', () => {
  it('turns a filter on and off', async () => {
    const onChange = vi.fn();
    const { container } = render(<SelectableTag selected={false} onChange={onChange}>Phishing</SelectableTag>);
    const tag = screen.getByRole('button', { name: 'Phishing' });
    expect(tag).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(tag);
    expect(onChange).toHaveBeenCalledWith(true);
    await expectNoAxeViolations(container);
  });

  it('opens details, and Esc closes them and returns focus', async () => {
    const { container } = render(<OperationalTag details="Messages that ask for a password.">Phishing</OperationalTag>);
    const tag = screen.getByRole('button', { name: 'Phishing' });
    await userEvent.click(tag);
    const box = screen.getByRole('dialog', { name: 'Phishing' });
    expect(box).toHaveFocus();
    await expectNoAxeViolations(container);
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(tag).toHaveFocus();
  });
});

describe('CMP-019 Tile variants', () => {
  it('makes the whole tile one link, without a target when disabled', async () => {
    const { container } = render(
      <>
        <ClickableTile title="Rules" href="#rules" headingLevel={2}>128 rules</ClickableTile>
        <ClickableTile title="Archive" href="#archive" headingLevel={2} disabled />
      </>,
    );
    expect(screen.getByRole('link', { name: /Rules/ })).toHaveAttribute('href', '#rules');
    const disabled = screen.getByRole('link', { name: 'Archive' });
    expect(disabled).not.toHaveAttribute('href');
    expect(disabled).toHaveAttribute('aria-disabled', 'true');
    await expectNoAxeViolations(container);
  });

  it('uses radio buttons for one choice and checkboxes for several', async () => {
    const one = vi.fn();
    const many = vi.fn();
    const options = [{ value: 'a', title: 'All alerts', description: 'About 120 a day' }, { value: 'b', title: 'Critical only' }];
    const { container } = render(
      <>
        <TileGroup legend="Alerts" options={options} value="a" onChange={one} />
        <TileGroup legend="Sources" multiple options={options} value={['a']} onChange={many} />
      </>,
    );
    const first = within(screen.getByRole('group', { name: 'Alerts' }));
    expect(first.getByRole('radio', { name: 'All alerts' })).toBeChecked();
    expect(first.getByRole('radio', { name: 'All alerts' })).toHaveAccessibleDescription('About 120 a day');
    await userEvent.click(first.getByRole('radio', { name: 'Critical only' }));
    expect(one).toHaveBeenCalledWith('b');
    const second = within(screen.getByRole('group', { name: 'Sources' }));
    await userEvent.click(second.getByRole('checkbox', { name: 'Critical only' }));
    expect(many).toHaveBeenLastCalledWith(['a', 'b']);
    await userEvent.click(second.getByRole('checkbox', { name: 'All alerts' }));
    expect(many).toHaveBeenLastCalledWith([]);
    await expectNoAxeViolations(container);
  });

  it('opens its details from the title', async () => {
    const { container } = render(<ExpandableTile title="Time to respond" headingLevel={2} details="Longest: 2 h">18 min</ExpandableTile>);
    expect(screen.getByText('Longest: 2 h')).not.toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: 'Time to respond' }));
    expect(screen.getByText('Longest: 2 h')).toBeVisible();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-023 Context menu', () => {
  const open = (el: Element) => {
    const event = createEvent.contextMenu(el, { clientX: 20, clientY: 20 });
    fireEvent(el, event);
    return event;
  };

  it('opens with the actions of the element, and Esc returns focus', async () => {
    const run = vi.fn();
    const { container } = render(
      <ContextMenu label="Actions" items={(target) => (target.textContent === 'None' ? [] : [{ label: `Open ${target.textContent}`, onSelect: run }, { label: 'Copy' }])}>
        <button type="button">host-sample-01</button>
        <p>None</p>
      </ContextMenu>,
    );
    const host = screen.getByRole('button', { name: 'host-sample-01' });
    host.focus();
    expect(open(host).defaultPrevented).toBe(true);
    expect(screen.getByRole('menuitem', { name: 'Open host-sample-01' })).toHaveFocus();
    await expectNoAxeViolations(container);
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Copy' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).toBeNull();
    expect(host).toHaveFocus();
    open(host);
    await userEvent.click(screen.getByRole('menuitem', { name: 'Open host-sample-01' }));
    expect(run).toHaveBeenCalledOnce();
    // Without actions the browser menu opens as usual.
    expect(open(screen.getByText('None')).defaultPrevented).toBe(false);
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('closes on a press outside the menu, also inside its area', () => {
    render(
      <ContextMenu label="Actions" items={[{ label: 'Copy' }]}>
        <p>Area</p>
      </ContextMenu>,
    );
    open(screen.getByText('Area'));
    expect(screen.getByRole('menu', { name: 'Actions' })).toBeInTheDocument();
    fireEvent.pointerDown(screen.getByText('Area'));
    expect(screen.queryByRole('menu')).toBeNull();
  });
});

describe('CMP-025 Command palette, AI requests', () => {
  const commands = [{ id: 'x', label: 'Export alerts', group: 'Actions' as const, run: vi.fn() }];

  it('offers Ask only when nothing matches, and passes the text on', async () => {
    const onAsk = vi.fn();
    const onClose = vi.fn();
    const { container } = render(<CommandPalette open onClose={onClose} commands={commands} onAsk={onAsk} />);
    const field = screen.getByRole('combobox');
    await userEvent.type(field, 'export');
    expect(screen.queryByRole('option', { name: /Ask/ })).toBeNull();
    await userEvent.clear(field);
    await userEvent.type(field, 'Why is checkout slow? ');
    expect(screen.getByRole('option', { name: /Ask: Why is checkout slow\?/ })).toHaveAttribute('aria-selected', 'true');
    await expectNoAxeViolations(container);
    await userEvent.keyboard('{Enter}');
    expect(onAsk).toHaveBeenCalledWith('Why is checkout slow?');
    expect(onClose).toHaveBeenCalled();
  });

  it('shows no Ask result without an AI feature', async () => {
    render(<CommandPalette open onClose={() => {}} commands={commands} />);
    await userEvent.type(screen.getByRole('combobox'), 'zzz');
    expect(screen.queryByRole('option')).toBeNull();
  });
});
