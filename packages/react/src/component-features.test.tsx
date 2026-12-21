import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from './test-utils';
import {
  preview_BoxPlot as BoxPlot,
  preview_Chart as Chart,
  preview_DatePicker as DatePicker,
  preview_MenuButton as MenuButton,
  preview_RangeSlider as RangeSlider,
  preview_ScatterPlot as ScatterPlot,
  preview_Tabs as Tabs,
  preview_TreeView as TreeView,
  type MenuItem,
  type TabItem,
  type TreeNode,
} from './index';
import { preview_DataTableAdvanced as DataTableAdvanced, type DataTableAdvancedHeader, type DataTableAdvancedProps, type DataTableColumnLayout } from './index';

// Features added to components in Preview (GOV-004, DEC-068).

type Row = { id: string; name: string; site: string; cpu: number };
const ROWS: Row[] = [
  { id: '1', name: 'web-01', site: 'Jakarta', cpu: 40 },
  { id: '2', name: 'web-02', site: 'Surabaya', cpu: 90 },
  { id: '3', name: 'db-01', site: 'Jakarta', cpu: 70 },
];
const HEADERS: DataTableAdvancedHeader<Row>[] = [
  { key: 'name', header: 'Host', sortable: true, required: true },
  { key: 'site', header: 'Site', sortable: true },
  { key: 'cpu', header: 'CPU', align: 'end', sortable: true, sortValue: (r) => r.cpu },
];
const table = (props: Partial<DataTableAdvancedProps<Row>> = {}) => <DataTableAdvanced title="Hosts" headers={HEADERS} rows={ROWS} itemName="hosts" {...props} />;
const names = () => screen.getAllByRole('columnheader').map((h) => h.textContent);
const last = <T,>(f: { mock: { calls: T[][] } }) => f.mock.calls[f.mock.calls.length - 1][0];

describe('CMP-017 columns the user arranges', () => {
  it('changes a width with the keyboard and by dragging, and reports the layout', async () => {
    const user = userEvent.setup();
    const onLayoutChange = vi.fn<(l: DataTableColumnLayout[]) => void>();
    const { container } = render(table({ resizableColumns: true, onLayoutChange }));
    const handle = screen.getByRole('separator', { name: 'Width of Host' });
    expect(handle).toHaveAttribute('aria-valuenow', '160');
    handle.focus();
    await user.keyboard('{ArrowRight}{ArrowRight}{ArrowLeft}');
    expect(handle).toHaveAttribute('aria-valuenow', '176');
    expect(last(onLayoutChange)[0]).toMatchObject({ key: 'name', width: 176 });
    const calls = onLayoutChange.mock.calls.length;
    handle.setPointerCapture = () => undefined;
    fireEvent(handle, new MouseEvent('pointerdown', { bubbles: true, clientX: 100 }));
    fireEvent(handle, new MouseEvent('pointermove', { bubbles: true, clientX: 150 }));
    expect(onLayoutChange.mock.calls.length).toBe(calls);
    fireEvent.pointerUp(handle);
    expect(last(onLayoutChange)[0].width).toBe(226);
    await expectNoAxeViolations(container);
  });

  it('moves and pins columns in the column settings and keeps focus', async () => {
    const user = userEvent.setup();
    const { container } = render(table({ columnSettings: true, reorderColumns: true, pinColumns: true }));
    await user.click(screen.getByRole('button', { name: 'Columns' }));
    const down = screen.getByRole('button', { name: 'Move Host down' });
    await user.click(down);
    expect(names()).toEqual(['Site', 'Host', 'CPU']);
    expect(screen.getByRole('button', { name: 'Move Host down' })).toHaveFocus();
    expect(screen.getByText('Host moved to position 2 of 3')).toBeInTheDocument();
    await user.keyboard('{Enter}');
    expect(names()).toEqual(['Site', 'CPU', 'Host']);
    // The button is disabled at the end of the list, so focus moves to its neighbor.
    expect(screen.getByRole('button', { name: 'Move Host up' })).toHaveFocus();
    await user.click(screen.getByRole('button', { name: 'Pin CPU' }));
    expect(names()).toEqual(['CPU', 'Site', 'Host']);
    expect(screen.getByRole('button', { name: 'Pin CPU' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Move CPU down' })).toBeDisabled();
    await expectNoAxeViolations(container);
  });

  it('starts with a stored layout and adds columns that the layout does not know', () => {
    render(table({ initialLayout: [{ key: 'cpu', pinned: true, width: 100 }, { key: 'site', hidden: true }, { key: 'gone' }] }));
    expect(names()).toEqual(['CPU', 'Host']);
  });
});

describe('CMP-017 virtual rows', () => {
  const many: Row[] = Array.from({ length: 5000 }, (_, i) => ({ id: `r${i}`, name: `host-${i}`, site: 'Jakarta', cpu: i % 100 }));
  it('draws only the rows in view and tells assistive technology the whole length', async () => {
    const { container } = render(table({ rows: many, virtual: true, scrollHeight: '20rem' }));
    expect(screen.getByRole('table')).toHaveAttribute('aria-rowcount', '5001');
    expect(screen.getAllByRole('row').length).toBeLessThan(60);
    const scroller = container.querySelector('.dt--data-table__content')!;
    fireEvent.scroll(scroller, { target: { scrollTop: 40 * 2500 } });
    expect(screen.getByText('host-2500')).toBeInTheDocument();
    expect(screen.queryByText('host-0')).not.toBeInTheDocument();
    expect(screen.getByText('host-2500').closest('tr')).toHaveAttribute('aria-rowindex', '2502');
  });

  it('keeps the row that has focus', () => {
    const { container } = render(table({ rows: many, virtual: true, scrollHeight: '20rem', batchActions: [{ label: 'Restart', onClick: () => undefined }] }));
    const box = screen.getByRole('checkbox', { name: 'Select host-1' });
    box.focus();
    fireEvent.scroll(container.querySelector('.dt--data-table__content')!, { target: { scrollTop: 40 * 2500 } });
    expect(box).toHaveFocus();
    expect(screen.getByText('host-2500')).toBeInTheDocument();
  });
});

describe('CMP-017 grouped and nested rows', () => {
  it('groups rows under a heading that can be collapsed', async () => {
    const user = userEvent.setup();
    const { container } = render(table({ groupBy: 'site' }));
    const jakarta = screen.getByRole('button', { name: 'Jakarta, 2 hosts' });
    expect(jakarta).toHaveAttribute('aria-expanded', 'true');
    await user.click(jakarta);
    expect(screen.queryByText('web-01')).not.toBeInTheDocument();
    expect(screen.getByText('web-02')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('opens nested rows, and shows a match below a closed row', async () => {
    const user = userEvent.setup();
    const { container } = render(table({ searchLabel: 'Search hosts', getSubRows: (r) => (r.id === '1' ? [{ id: '1a', name: 'eth0', site: 'Jakarta', cpu: 5 }] : undefined) }));
    expect(screen.queryByText('eth0')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Rows below web-01, 1' }));
    expect(screen.getByText('eth0').closest('td')).toHaveTextContent('eth0, level 2');
    await expectNoAxeViolations(container);
    await user.click(screen.getByRole('button', { name: 'Rows below web-01, 1' }));
    await user.type(screen.getByRole('searchbox'), 'eth');
    expect(screen.getByText('eth0')).toBeInTheDocument();
    expect(screen.getByText('web-01')).toBeInTheDocument();
    expect(screen.queryByText('web-02')).not.toBeInTheDocument();
  });
});

describe('CMP-017 pinned rows', () => {
  const firstColumn = () => screen.getAllByRole('row').slice(1).map((r) => within(r).getAllByRole('cell')[1].textContent);

  it('pins a row with a named toggle button and announces it', async () => {
    const user = userEvent.setup();
    const onPinChange = vi.fn();
    const { container } = render(table({ pinRows: true, onPinChange }));
    const pin = screen.getByRole('button', { name: 'Pin web-02' });
    expect(pin).toHaveAttribute('aria-pressed', 'false');
    await user.click(pin);
    expect(pin).toHaveAttribute('aria-pressed', 'true');
    expect(onPinChange).toHaveBeenLastCalledWith(['2']);
    expect(screen.getByRole('status')).toHaveTextContent('web-02 pinned');
    pin.focus();
    await user.keyboard('{Enter}');
    expect(pin).toHaveAttribute('aria-pressed', 'false');
    expect(onPinChange).toHaveBeenLastCalledWith([]);
    await expectNoAxeViolations(container);
  });

  it('shows pinned rows first in the sort order, with a controlled list and another language', async () => {
    const user = userEvent.setup();
    render(table({ pinRows: true, pinnedRowIds: ['3', '2'], pinnedRowsFirst: true, pinLabel: (name) => `Sematkan ${name}`, initialSort: { key: 'name', direction: 'ascending' } }));
    expect(firstColumn()).toEqual(['db-01', 'web-02', 'web-01']);
    expect(screen.getByRole('button', { name: 'Sematkan db-01' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: /Host/ }));
    expect(firstColumn()).toEqual(['web-02', 'db-01', 'web-01']);
  });

  it('works with selection and grouped rows', async () => {
    render(table({ pinRows: true, defaultPinnedRowIds: ['3'], pinnedRowsFirst: true, groupBy: 'site', batchActions: [{ label: 'Restart', onClick: () => {} }] }));
    const jakarta = screen.getAllByRole('row').filter((r) => within(r).queryByRole('button', { name: /^Pin / }));
    expect(within(jakarta[0]).getByRole('button', { name: 'Pin db-01' })).toHaveAttribute('aria-pressed', 'true');
    expect(within(jakarta[0]).getByRole('checkbox', { name: 'Select db-01' })).toBeInTheDocument();
  });
});

describe('CMP-017 editing in cells', () => {
  function Editable({ onSave }: { onSave: (value: string) => void }) {
    const [rows, setRows] = useState(ROWS);
    return table({
      rows,
      headers: [HEADERS[0], { ...HEADERS[1], edit: { type: 'select', options: ['Jakarta', 'Surabaya'] } }, { ...HEADERS[2], edit: { type: 'number', validate: (v) => (Number(v) > 100 ? 'Enter at most 100' : undefined) } }],
      onCellEdit: (row, key, value) => {
        onSave(value);
        setRows((all) => all.map((r) => (r.id === row.id ? { ...r, [key]: key === 'cpu' ? Number(value) : value } : r)));
      },
    });
  }
  it('saves with Enter once, cancels with Esc and returns focus', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    const { container } = render(<Editable onSave={onSave} />);
    await user.click(screen.getByRole('button', { name: '40, edit CPU of web-01' }));
    const field = screen.getByRole('textbox', { name: 'CPU of web-01' });
    expect(field).toHaveFocus();
    await expectNoAxeViolations(container);
    await user.clear(field);
    await user.type(field, '500{Enter}');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter at most 100');
    expect(field).toHaveAttribute('aria-invalid', 'true');
    await user.clear(field);
    await user.type(field, '55{Enter}');
    expect(onSave.mock.calls).toEqual([['55']]);
    expect(screen.getByRole('button', { name: '55, edit CPU of web-01' })).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.type(screen.getByRole('textbox'), '9{Escape}');
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: '55, edit CPU of web-01' })).toHaveFocus();
  });

  it('saves a select when the user leaves it', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<Editable onSave={onSave} />);
    const row = screen.getByText('web-01').closest('tr')!;
    await user.click(within(row).getByRole('button', { name: 'Jakarta, edit Site of web-01' }));
    await user.selectOptions(screen.getByRole('combobox', { name: 'Site of web-01' }), 'Surabaya');
    await user.tab();
    expect(onSave.mock.calls).toEqual([['Surabaya']]);
  });
});

describe('CMP-028 locale and month', () => {
  it('shows and reads dates in the format of the locale and keeps ISO values', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(<DatePicker label="Due date" locale="id-ID" today="2026-12-15" defaultValue="2026-12-18" onChange={onChange} />);
    const field = screen.getByRole('textbox', { name: 'Due date' });
    expect(field).toHaveValue('18/12/2026');
    expect(screen.getByText('Format: DD/MM/YYYY')).toBeInTheDocument();
    await user.clear(field);
    await user.type(field, '5/1/2027');
    await user.tab();
    expect(onChange.mock.calls[onChange.mock.calls.length - 1][0]).toBe('2027-01-05');
    expect(field).toHaveValue('05/01/2027');
    await user.clear(field);
    await user.type(field, '13/13/2027');
    await user.tab();
    expect(screen.getByText('Enter a date as DD/MM/YYYY')).toBeInTheDocument();
    await user.clear(field);
    await user.type(field, '2027-02-03');
    await user.tab();
    expect(field).toHaveValue('03/02/2027');
    await user.click(container.querySelector('button')!);
    expect(screen.getAllByRole('columnheader')[0]).toHaveAttribute('abbr', 'Minggu');
    await expectNoAxeViolations(container);
  });

  it('chooses a month with the keyboard', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(<DatePicker label="Report month" variant="month" today="2026-12-15" defaultValue="2026-11" max="2027-01" onChange={onChange} />);
    await user.click(container.querySelector('button')!);
    expect(screen.getByRole('button', { name: 'November 2026' })).toHaveFocus();
    await expectNoAxeViolations(container);
    await user.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByRole('button', { name: 'January 2027' })).toHaveFocus();
    expect(screen.getByRole('button', { name: 'February 2027' })).toBeDisabled();
    await user.keyboard('{Enter}');
    expect(onChange.mock.calls[0][0]).toBe('2027-01');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('CMP-036 combination, range band, scatter and box plot', () => {
  it('names the range in the live text and in the table', async () => {
    const user = userEvent.setup();
    const { container } = render(<Chart type="line" title="Response time" summary="Stable." categories={['08:00', '09:00']} series={[{ name: 'p50', values: [100, 120] }]} ranges={[{ name: 'p50 to p95', low: [100, 120], high: [200, null] }]} />);
    screen.getByRole('img').focus();
    await user.keyboard('{ArrowRight}');
    expect(container.querySelector('[aria-live]')).toHaveTextContent('p50 to p95 100 to 200');
    await expectNoAxeViolations(container);
    await user.click(screen.getByRole('button', { name: 'View as table' }));
    expect(screen.getByRole('cell', { name: '100 to 200' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'no data' })).toBeInTheDocument();
  });

  it('draws bars and a line in one chart', () => {
    const { container } = render(<Chart type="combination" title="Alerts" summary="Closed follows new." categories={['a', 'b']} series={[{ name: 'New', values: [3, 4] }, { name: 'Closed', values: [1, 2], as: 'line' }]} />);
    expect(container.querySelectorAll('.dt--chart__line')).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Closed' }).querySelector('line')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'New' }).querySelector('rect')).toBeInTheDocument();
  });

  it('moves between points and distributions with the arrow keys', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <>
        <ScatterPlot title="Hosts" summary="Rises." xTitle="Memory (%)" yTitle="Time (ms)" series={[{ name: 'Web', points: [{ label: 'web-02', x: 50, y: 200 }, { label: 'web-01', x: 20, y: 100 }] }]} />
        <BoxPlot title="Services" summary="Wide." distributions={[{ category: 'Search', low: 1, q1: 2, median: 3, q3: 4, high: 5, outliers: [9] }]} />
      </>,
    );
    const [scatter, box] = screen.getAllByRole('img');
    scatter.focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByText('web-01: Memory (%) 20, Time (ms) 100')).toBeInTheDocument();
    box.focus();
    await user.keyboard('{End}');
    expect(screen.getByText('Search: highest 5, upper quartile 4, median 3, lower quartile 2, lowest 1, outliers 9')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-010 closable tabs', () => {
  function Closable({ keep = false }: { keep?: boolean }) {
    const [tabs, setTabs] = useState<TabItem[]>(['a', 'b', 'c'].map((id) => ({ id, label: `Host ${id}`, closable: id !== 'a', content: `Panel ${id}` })));
    return <Tabs label="Hosts" tabs={tabs} defaultSelectedId="b" onClose={(id) => !keep && setTabs((all) => all.filter((t) => t.id !== id))} />;
  }
  it('closes with Delete and with the pointer, and moves focus to a neighbor', async () => {
    const user = userEvent.setup();
    const { container } = render(<Closable />);
    const tab = screen.getByRole('tab', { name: 'Host b' });
    expect(tab).toHaveAccessibleDescription('Press Delete to close the tab');
    await expectNoAxeViolations(container);
    tab.focus();
    await user.keyboard('{Delete}');
    expect(screen.queryByRole('tab', { name: 'Host b' })).not.toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Host c' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Host c' })).toHaveAttribute('aria-selected', 'true');
    await user.click(screen.getByTitle('Close Host c'));
    expect(screen.getByRole('tab', { name: 'Host a' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{Delete}');
    expect(screen.getByRole('tab', { name: 'Host a' })).toBeInTheDocument();
  });

  it('keeps the tab and the selection when the product keeps it', async () => {
    const user = userEvent.setup();
    render(<Closable keep />);
    screen.getByRole('tab', { name: 'Host b' }).focus();
    await user.keyboard('{Delete}');
    expect(screen.getByRole('tab', { name: 'Host b' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Host b' })).toHaveAttribute('aria-selected', 'true');
  });
});

describe('CMP-023 submenus and check marks', () => {
  const items = (onSelect: (name: string) => void): MenuItem[] => [
    { label: 'Assign' },
    { label: 'Severity', items: ['High', 'Low'].map((label) => ({ label, radio: true, checked: label === 'Low', onSelect: () => onSelect(label) })) },
    { label: 'Show resolved', checked: true, onSelect: () => onSelect('resolved') },
  ];
  it('opens a submenu with Right, closes it with Left and Esc, and returns focus to the button after a choice', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const { container } = render(<MenuButton label="Actions" items={items(onSelect)} />);
    await user.click(screen.getByRole('button', { name: 'Actions' }));
    await user.keyboard('{ArrowDown}{ArrowRight}');
    const parent = screen.getByRole('menuitem', { name: 'Severity' });
    expect(parent).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menuitemradio', { name: 'High' })).toHaveFocus();
    expect(screen.getByRole('menuitemradio', { name: 'Low' })).toHaveAttribute('aria-checked', 'true');
    await expectNoAxeViolations(container);
    await user.keyboard('{ArrowLeft}');
    expect(parent).toHaveFocus();
    expect(parent).toHaveAttribute('aria-expanded', 'false');
    await user.keyboard('{Enter}');
    expect(screen.getByRole('menuitemradio', { name: 'High' })).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(parent).toHaveFocus();
    await user.keyboard('{ArrowRight}{ArrowDown}{Enter}');
    expect(onSelect.mock.calls).toEqual([['Low']]);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveFocus();
  });

  it('moves past an open submenu and closes it', async () => {
    const user = userEvent.setup();
    render(<MenuButton label="Actions" items={items(() => undefined)} />);
    await user.click(screen.getByRole('button', { name: 'Actions' }));
    await user.hover(screen.getByRole('menuitem', { name: 'Severity' }));
    expect(await screen.findByRole('menuitemradio', { name: 'High' })).toBeInTheDocument();
    await user.keyboard('{End}');
    expect(screen.getByRole('menuitemcheckbox', { name: 'Show resolved' })).toHaveFocus();
    expect(screen.queryByRole('menuitemradio', { name: 'High' })).not.toBeInTheDocument();
  });
});

describe('CMP-035 several nodes', () => {
  const nodes: TreeNode[] = [
    { id: 'r', label: 'Rack', children: [{ id: 'a', label: 'host-a' }, { id: 'b', label: 'host-b' }, { id: 'x', label: 'host-x', disabled: true }] },
    { id: 'c', label: 'host-c' },
  ];
  it('chooses a parent through its children, and everything with Ctrl+A', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    function Example() {
      const [ids, setIds] = useState(['a']);
      return <TreeView label="Hosts" nodes={nodes} defaultExpanded={['r']} multiple selectedIds={ids} onSelectedIdsChange={(v) => (onChange(v), setIds(v))} />;
    }
    const { container } = render(<Example />);
    const rack = screen.getByRole('treeitem', { name: 'Rack' });
    expect(screen.getByRole('tree')).toHaveAttribute('aria-multiselectable', 'true');
    expect(rack).toHaveAttribute('aria-checked', 'mixed');
    await expectNoAxeViolations(container);
    rack.focus();
    await user.keyboard(' ');
    expect(last(onChange)).toEqual(['a', 'b']);
    expect(rack).toHaveAttribute('aria-checked', 'true');
    await user.keyboard('{Control>}a{/Control}');
    expect(last(onChange)).toEqual(['a', 'b', 'c']);
    await user.keyboard('{Control>}a{/Control}');
    expect(last(onChange)).toEqual([]);
    await user.click(screen.getByText('host-x'));
    expect(last(onChange)).toEqual([]);
  });
});

describe('CMP-051 range slider', () => {
  it('keeps the lower value at or below the upper value', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(<RangeSlider label="Risk score" min={0} max={100} step={5} defaultValue={[20, 40]} onChange={onChange} />);
    const from = screen.getByRole('slider', { name: 'Risk score, from' });
    fireEvent.change(from, { target: { value: '60' } });
    expect(last(onChange)).toEqual([40, 40]);
    expect(from).toHaveValue('40');
    const to = screen.getByRole('spinbutton', { name: 'Risk score, to' });
    await user.clear(to);
    await user.type(to, '30');
    expect(to).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Enter a value from 40 to 100.')).toBeInTheDocument();
    await user.clear(to);
    await user.type(to, '75');
    expect(last(onChange)).toEqual([40, 75]);
    await expectNoAxeViolations(container);
  });
});
