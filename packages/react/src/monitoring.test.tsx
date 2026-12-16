import { useState } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { preview_AutoRefresh as AutoRefresh, preview_ComboBox as ComboBox, preview_HeaderUserMenu as HeaderUserMenu, preview_Slider as Slider, preview_TextArea as TextArea, preview_ToastProvider as ToastProvider, preview_useToast as useToast, preview_DataTableAdvanced as DataTableAdvanced, preview_UptimeBar as UptimeBar, preview_UptimeLegend as UptimeLegend, preview_NetworkTopology as NetworkTopology, preview_ServiceMap as ServiceMap, preview_TraceWaterfall as TraceWaterfall, type TraceSpan, preview_LogViewer as LogViewer, type LogEntry, preview_QueryEditor as QueryEditor, preview_checkQuery as checkQuery, preview_tokenizeQuery as tokenizeQuery, preview_DashboardGrid as DashboardGrid, preview_MultiSelect as MultiSelect, preview_DonutChart as DonutChart, preview_Widget as Widget, type DashboardItem, preview_Heatmap as Heatmap, preview_Meter as Meter, preview_Sparkline as Sparkline, preview_TimeRangePicker as TimeRangePicker, preview_durationMs as durationMs, preview_isValidTime as isValidTime, type TimeRange } from './index';
import { expectNoAxeViolations } from './test-utils';

describe('CMP-038 Time range picker', () => {
  function Demo({ onChange = () => {} }: { onChange?: (r: TimeRange) => void }) {
    const [value, setValue] = useState<TimeRange>({ type: 'relative', duration: '1h' });
    const [zone, setZone] = useState('UTC');
    return (
      <TimeRangePicker
        value={value}
        onChange={(r) => {
          setValue(r);
          onChange(r);
        }}
        timeZones={['UTC', 'Asia/Jakarta']}
        timeZone={zone}
        onTimeZoneChange={setZone}
      />
    );
  }

  it('names the range and time zone, and picks a quick range with the keyboard', async () => {
    render(<Demo />);
    const trigger = screen.getByRole('button', { name: 'Time range: Last 1 hour, UTC' });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Last 1 hour' })).toHaveFocus();
    await expectNoAxeViolations(document.body);
    await userEvent.click(screen.getByRole('button', { name: 'Last 24 hours' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Time range: Last 24 hours, UTC' })).toHaveFocus();
  });

  it('checks a custom range before applying it, and closes with Escape', async () => {
    const onChange = vi.fn();
    render(<Demo onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: /Time range/ }));
    await userEvent.type(screen.getByRole('textbox', { name: 'Start' }), '2026-12-15 12:00');
    await userEvent.type(screen.getByRole('textbox', { name: 'End' }), '2026-12-15 08:00');
    await userEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(screen.getByText('Enter an end time after the start time.')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'End' })).toHaveFocus();
    await userEvent.clear(screen.getByRole('textbox', { name: 'End' }));
    await userEvent.type(screen.getByRole('textbox', { name: 'End' }), '2026-12-15 18:00');
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Time zone' }), 'Asia/Jakarta');
    await userEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(onChange).toHaveBeenCalledWith({ type: 'absolute', start: '2026-12-15 12:00', end: '2026-12-15 18:00' });
    expect(screen.getByRole('button', { name: 'Time range: 2026-12-15 12:00 to 2026-12-15 18:00, Asia/Jakarta' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Time range/ }));
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('parses durations and times', () => {
    expect(durationMs('15m')).toBe(900_000);
    expect(durationMs('7d')).toBe(604_800_000);
    expect(isValidTime('2026-02-30 10:00')).toBe(false);
    expect(isValidTime('2026-12-15 23:59')).toBe(true);
  });
});

describe('CMP-038 Auto refresh', () => {
  it('refreshes on demand and at the chosen interval', async () => {
    vi.useFakeTimers();
    const onRefresh = vi.fn();
    function Demo() {
      const [interval, setInterval] = useState(0);
      return <AutoRefresh interval={interval} onIntervalChange={setInterval} onRefresh={onRefresh} />;
    }
    const { container } = render(<Demo />);
    act(() => screen.getByRole('button', { name: 'Refresh now' }).click());
    expect(onRefresh).toHaveBeenCalledTimes(1);
    const select = screen.getByRole('combobox', { name: 'Auto refresh' });
    act(() => {
      (select as HTMLSelectElement).value = '30';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    act(() => vi.advanceTimersByTime(60_000));
    expect(onRefresh).toHaveBeenCalledTimes(3);
    vi.useRealTimers();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-039 to CMP-042 Sparkline, meter, donut chart and heatmap', () => {
  it('names a sparkline and reports a meter value with its status', async () => {
    const { container } = render(
      <div>
        <Sparkline label="Requests per minute, rising from 120 to 180" values={[120, 140, null, 160, 180]} latest="180" />
        <Meter label="Disk used on host-sample-01" value={88} valueText="88%" warningAt={75} errorAt={90} target={{ value: 80, label: 'Target 80%' }} />
      </div>,
    );
    expect(screen.getByRole('img', { name: 'Requests per minute, rising from 120 to 180' })).toBeInTheDocument();
    const meter = screen.getByRole('meter', { name: 'Disk used on host-sample-01' });
    expect(meter).toHaveAttribute('aria-valuetext', '88%, above the warning limit');
    expect(screen.getByText('Warning')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('moves through donut parts with the arrow keys and shows them as a table', async () => {
    const { container } = render(
      <DonutChart title="Most alerts come from endpoints" summary="Endpoints 60, network 30, email 10." totalLabel="Alerts" data={[{ name: 'Endpoint', value: 60 }, { name: 'Network', value: 30 }, { name: 'Email', value: 10 }]} />,
    );
    screen.getByRole('img', { name: 'Most alerts come from endpoints' }).focus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByText('Network: 30, 30% of 100')).toBeInTheDocument();
    await expectNoAxeViolations(container);
    await userEvent.click(screen.getByRole('button', { name: 'View as table' }));
    expect(screen.getByRole('cell', { name: '30%' })).toBeInTheDocument();
  });

  it('moves through heatmap cells in two directions and announces each', async () => {
    const { container } = render(
      <Heatmap title="Failed logins peak on Monday mornings" summary="Most failed logins are on Monday from 08:00 to 10:00." valueLabel="Failed logins" rows={['Mon', 'Tue']} columns={['08:00', '09:00']} values={[[40, 32], [5, null]]} />,
    );
    screen.getByRole('img', { name: 'Failed logins peak on Monday mornings' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByText('Mon, 08:00: 40 failed logins')).toBeInTheDocument();
    await userEvent.keyboard('{ArrowDown}{ArrowRight}');
    expect(screen.getByText('Tue, 09:00: no data')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-043 Dashboard grid and CMP-044 Widget', () => {
  const start: DashboardItem[] = [
    { id: 'a', title: 'Open alerts', width: 4 },
    { id: 'b', title: 'Alert trend', width: 8 },
    { id: 'c', title: 'Sensor health', width: 4 },
  ];
  function Board({ onRemove }: { onRemove?: (id: string) => void }) {
    const [items, setItems] = useState(start);
    return <DashboardGrid label="Overview widgets" items={items} onLayoutChange={setItems} editing onRemove={onRemove} renderItem={(i) => <Widget title={i.title}>Content of {i.title}</Widget>} />;
  }

  it('moves a widget with the keyboard and announces each step', async () => {
    render(<Board />);
    const handle = screen.getByRole('button', { name: 'Move Open alerts' });
    handle.focus();
    await userEvent.keyboard(' ');
    expect(screen.getByText(/Open alerts picked up, position 1 of 3/)).toBeInTheDocument();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByText('Open alerts, position 3 of 3.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Move Open alerts' })).toHaveFocus();
    await userEvent.keyboard(' ');
    const titles = screen.getAllByRole('heading').map((h) => h.textContent);
    expect(titles).toEqual(['Alert trend', 'Sensor health', 'Open alerts']);
  });

  it('cancels a move with Escape', async () => {
    render(<Board />);
    screen.getByRole('button', { name: 'Move Open alerts' }).focus();
    await userEvent.keyboard(' {ArrowRight}{Escape}');
    expect(screen.getAllByRole('heading')[0]).toHaveTextContent('Open alerts');
    expect(screen.getByText(/Move canceled/)).toBeInTheDocument();
  });

  it('resizes and removes a widget from its layout menu', async () => {
    const onRemove = vi.fn();
    const { container } = render(<Board onRemove={onRemove} />);
    await userEvent.click(screen.getByRole('button', { name: 'Layout options for Sensor health' }));
    await userEvent.click(screen.getByRole('menuitem', { name: 'Make wider' }));
    expect(screen.getByText('Sensor health, 6 of 12 columns wide.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Layout options for Sensor health' }));
    await userEvent.click(screen.getByRole('menuitem', { name: 'Remove widget' }));
    expect(onRemove).toHaveBeenCalledWith('c');
    await expectNoAxeViolations(container);
  });

  it('shows the loading, error, empty and stale states of a widget', async () => {
    const onRetry = vi.fn();
    const { container } = render(
      <div>
        <Widget title="Loading widget" status="loading" />
        <Widget title="Failed widget" status="error" errorText="The sensor service did not answer." onRetry={onRetry} />
        <Widget title="Empty widget" status="empty" emptyText="No alerts in this time range." />
        <Widget title="Stale widget" updatedText="Updated 10:42" stale onRefresh={() => {}} expandable>
          Content
        </Widget>
      </div>,
    );
    expect(screen.getByRole('region', { name: 'Loading widget' })).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('The sensor service did not answer.');
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalled();
    expect(screen.getByText('No alerts in this time range.')).toBeInTheDocument();
    expect(screen.getByText('Updated 10:42. The data may be out of date.')).toBeInTheDocument();
    await expectNoAxeViolations(container);
    await userEvent.click(screen.getByRole('button', { name: 'Expand Stale widget' }));
    expect(screen.getByRole('dialog', { name: 'Stale widget' })).toBeInTheDocument();
  });
});

describe('CMP-005 Combo box and multiselect', () => {
  const HOSTS = [
    { id: 'h1', label: 'host-sample-01', description: '10.0.0.11' },
    { id: 'h2', label: 'host-sample-02', description: '10.0.0.12' },
    { id: 'h3', label: 'db-sample-01', description: '10.0.1.20', disabled: true },
    { id: 'h4', label: 'db-sample-02', description: '10.0.1.21' },
  ];
  function Combo() {
    const [v, setV] = useState<string | null>(null);
    return <ComboBox label="Host" items={HOSTS} value={v} onChange={setV} helperText="Type a name or an IP address" />;
  }
  function Multi({ filterable = false }: { filterable?: boolean }) {
    const [v, setV] = useState<string[]>([]);
    return <MultiSelect label="Hosts" items={HOSTS} value={v} onChange={setV} filterable={filterable} itemName="hosts" />;
  }

  it('filters the combo box by label or description and selects with Enter', async () => {
    const { container } = render(<Combo />);
    const box = screen.getByRole('combobox', { name: 'Host' });
    await userEvent.type(box, '10.0.1');
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['db-sample-0110.0.1.20', 'db-sample-0210.0.1.21']);
    await userEvent.keyboard('{ArrowDown}');
    expect(box).toHaveAttribute('aria-activedescendant', expect.stringMatching(/-1$/));
    await userEvent.keyboard('{Enter}');
    expect(box).toHaveValue('db-sample-02');
    expect(box).toHaveAttribute('aria-expanded', 'false');
    await expectNoAxeViolations(container);
  });

  it('skips disabled options, says when nothing matches and clears with Escape', async () => {
    render(<Combo />);
    const box = screen.getByRole('combobox', { name: 'Host' });
    box.focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{Enter}');
    expect(box).toHaveValue('db-sample-02');
    await userEvent.clear(box);
    await userEvent.type(box, 'zzz');
    expect(screen.getByRole('status')).toHaveTextContent('No options match.');
    await userEvent.keyboard('{Escape}{Escape}');
    expect(box).toHaveValue('');
  });

  it('keeps the multiselect open while options are toggled and announces the count', async () => {
    const { container } = render(<Multi />);
    const box = screen.getByRole('combobox', { name: /Hosts/ });
    box.focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('listbox', { name: 'Hosts' })).toHaveAttribute('aria-multiselectable', 'true');
    await userEvent.keyboard(' {ArrowDown} ');
    expect(screen.getAllByRole('option', { selected: true })).toHaveLength(2);
    expect(screen.getByText('host-sample-02 selected. 2 hosts selected.')).toBeInTheDocument();
    await expectNoAxeViolations(container);
    await userEvent.keyboard('{Escape}');
    await userEvent.click(screen.getByRole('button', { name: 'Clear 2 selected hosts' }));
    expect(screen.getByText('All hosts cleared.')).toBeInTheDocument();
  });

  it('filters a filterable multiselect', async () => {
    render(<Multi filterable />);
    await userEvent.type(screen.getByRole('combobox', { name: 'Hosts' }), 'db');
    expect(screen.getAllByRole('option')).toHaveLength(2);
    await userEvent.keyboard('{Enter}');
    expect(screen.getByText(/db-sample-02 selected/)).toBeInTheDocument();
  });
});

describe('CMP-045 Query editor', () => {
  const FIELDS = [
    { name: 'host', description: 'Host name', values: ['host-sample-01', 'host-sample-02'] },
    { name: 'severity', description: 'Alert severity', values: ['critical', 'high', 'medium', 'low'] },
    { name: 'rule', description: 'Detection rule', values: ['Credential dumping'] },
  ];

  it('marks field names, values and operators, and finds syntax problems', () => {
    const kinds = tokenizeQuery('severity:high AND NOT (host:host-sample-01)', FIELDS).filter((t) => t.kind !== 'space').map((t) => t.kind);
    expect(kinds).toEqual(['field', 'value', 'operator', 'operator', 'paren', 'field', 'value', 'paren']);
    expect(checkQuery('severity:high AND', FIELDS)?.message).toBe('Add a condition after AND.');
    expect(checkQuery('hots:a', FIELDS)?.message).toBe('Unknown field "hots". Fields: host, severity, rule.');
    expect(checkQuery('(host:a', FIELDS)?.message).toBe('Close the parenthesis.');
    expect(checkQuery('rule:"Credential', FIELDS)?.message).toBe('Close the quotation mark.');
    expect(checkQuery('severity:', FIELDS)?.message).toBe('Add a value after "severity:".');
    expect(checkQuery('rule:"Credential dumping" OR severity:high', FIELDS)).toBeNull();
    expect(checkQuery('severity:high AND NOT host:a', FIELDS)).toBeNull();
  });

  function Editor({ onSubmit }: { onSubmit: (q: string) => void }) {
    const [q, setQ] = useState('');
    return <QueryEditor label="Filter alerts" value={q} onChange={setQ} onSubmit={onSubmit} fields={FIELDS} history={['severity:critical']} />;
  }

  it('suggests fields, then values, and runs the query with Enter', async () => {
    const onSubmit = vi.fn();
    const { container } = render(<Editor onSubmit={onSubmit} />);
    const box = screen.getByRole('textbox', { name: 'Filter alerts' });
    await userEvent.type(box, 'sev');
    expect(screen.getByRole('option', { name: /severity:/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('1 suggestion. Use the arrow keys to choose one.')).toBeInTheDocument();
    await userEvent.keyboard('{Tab}');
    expect(box).toHaveValue('severity:');
    expect(screen.getAllByRole('option').map((o) => o.querySelector('.dt--query__option-label')?.textContent)).toEqual(['critical', 'high', 'medium', 'low']);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(box).toHaveValue('severity:high ');
    await expectNoAxeViolations(container);
    await userEvent.keyboard('{Enter}');
    expect(onSubmit).toHaveBeenCalledWith('severity:high');
  });

  it('shows the syntax problem when the query runs and does not run it', async () => {
    const onSubmit = vi.fn();
    render(<Editor onSubmit={onSubmit} />);
    await userEvent.type(screen.getByRole('textbox', { name: 'Filter alerts' }), 'hots:a{Escape}');
    await userEvent.click(screen.getByRole('button', { name: 'Run query' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Unknown field "hots".');
    expect(screen.getByRole('textbox', { name: 'Filter alerts' })).toHaveAttribute('aria-invalid', 'true');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('offers recent queries when the field is empty', async () => {
    render(<Editor onSubmit={() => {}} />);
    screen.getByRole('textbox', { name: 'Filter alerts' }).focus();
    expect(await screen.findByRole('option', { name: /severity:critical/ })).toBeInTheDocument();
  });
});

describe('CMP-046 Log viewer', () => {
  const LEVELS = ['info', 'warn', 'error', 'debug'] as const;
  const ENTRIES: LogEntry[] = Array.from({ length: 500 }, (_, i) => ({
    id: `e${i}`,
    timestamp: `2026-12-16 09:${String(Math.floor(i / 60)).padStart(2, '0')}:${String(i % 60).padStart(2, '0')}.000`,
    level: LEVELS[i % 4],
    source: i % 2 ? 'checkout-sample' : 'search-sample',
    message: `Request ${i} finished with status ${i % 4 === 2 ? 500 : 200}`,
    fields: { host: `host-sample-0${(i % 3) + 1}`, trace_id: `trace-${i}` },
  }));

  it('renders only the entries in view and moves with the keyboard', async () => {
    const { container } = render(<LogViewer label="Logs of checkout" entries={ENTRIES} highlight="status 500" />);
    const grid = screen.getByRole('grid', { name: 'Logs of checkout' });
    expect(grid).toHaveAttribute('aria-rowcount', '500');
    expect(screen.getAllByRole('row').length).toBeLessThan(40);
    expect(container.querySelectorAll('mark').length).toBeGreaterThan(0);
    screen.getAllByRole('row')[0].focus();
    await userEvent.keyboard('{End}');
    expect(document.activeElement).toHaveAttribute('aria-rowindex', '500');
    await userEvent.keyboard('{Home}{ArrowDown}{ArrowDown}');
    expect(document.activeElement).toHaveAttribute('aria-rowindex', '3');
    expect(within(document.activeElement as HTMLElement).getByText('Error')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('shows the details of an entry and filters by a field', async () => {
    const onFieldFilter = vi.fn();
    const { container } = render(<LogViewer label="Logs" entries={ENTRIES.slice(0, 20)} onFieldFilter={onFieldFilter} />);
    screen.getAllByRole('row')[2].focus();
    await userEvent.keyboard('{Enter}');
    const detail = screen.getByRole('region', { name: 'Log entry details' });
    expect(within(detail).getByText('Request 2 finished with status 500', { selector: 'p' })).toBeInTheDocument();
    await userEvent.click(within(detail).getByRole('button', { name: 'Filter by host' }));
    await userEvent.click(screen.getByRole('menuitem', { name: 'Filter out host-sample-03' }));
    expect(onFieldFilter).toHaveBeenCalledWith('host', 'host-sample-03', 'exclude');
    await expectNoAxeViolations(container);
    await userEvent.click(within(detail).getByRole('button', { name: 'Close log entry details' }));
    expect(screen.queryByRole('region', { name: 'Log entry details' })).not.toBeInTheDocument();
  });

  it('counts new entries while paused and offers to jump to them', async () => {
    function Live() {
      const [entries, setEntries] = useState(ENTRIES.slice(0, 5));
      const [paused, setPaused] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setEntries(ENTRIES.slice(0, entries.length + 2))}>
            Add
          </button>
          <LogViewer label="Live logs" entries={entries} live paused={paused} onPausedChange={setPaused} />
        </>
      );
    }
    render(<Live />);
    await userEvent.click(screen.getByRole('button', { name: 'Pause' }));
    expect(screen.getByText('Paused')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Add' }));
    await userEvent.click(screen.getByRole('button', { name: '2 new entries, jump to latest' }));
    expect(screen.getByText('Live')).toBeInTheDocument();
  });

  it('says when there are no entries', () => {
    render(<LogViewer label="Logs" entries={[]} />);
    expect(screen.getByText('No log entries for this query and time range.')).toBeInTheDocument();
  });
});

describe('CMP-047 Trace waterfall', () => {
  const SPANS: TraceSpan[] = [
    { id: 's1', name: 'POST /api/orders', service: 'gateway', start: 0, duration: 420 },
    { id: 's2', parentId: 's1', name: 'createOrder', service: 'orders', start: 12, duration: 380 },
    { id: 's3', parentId: 's2', name: 'INSERT orders', service: 'postgres', start: 30, duration: 45 },
    { id: 's4', parentId: 's2', name: 'charge', service: 'payments', start: 90, duration: 300, status: 'error' },
    { id: 's5', parentId: 's1', name: 'audit', service: 'audit', start: 400, duration: 8 },
  ];

  it('shows the spans as a tree with a summary and moves with the keyboard', async () => {
    const onSelect = vi.fn();
    const { container } = render(<TraceWaterfall label="Trace of POST /api/orders" spans={SPANS} onSelect={onSelect} />);
    const tree = screen.getByRole('treegrid', { name: 'Trace of POST /api/orders' });
    expect(tree).toHaveAccessibleDescription('5 spans, 5 services, 420 ms, 1 error');
    const rows = within(tree).getAllByRole('row').slice(1);
    expect(rows.map((r) => r.getAttribute('aria-level'))).toEqual(['1', '2', '3', '3', '2']);
    rows[0].focus();
    await userEvent.keyboard('{ArrowDown}{ArrowLeft}');
    expect(within(tree).getAllByRole('row')).toHaveLength(4);
    expect(document.activeElement).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{ArrowLeft}');
    expect(document.activeElement).toHaveAttribute('aria-level', '1');
    await userEvent.keyboard('{ArrowDown}{ArrowRight}{ArrowRight}{ArrowDown}{Enter}');
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 's4' }));
    await expectNoAxeViolations(container);
  });
});

describe('CMP-048 Service map', () => {
  const NODES = [
    { id: 'web', label: 'web-sample', kind: 'service', status: 'normal' as const, detail: '320 rpm' },
    { id: 'orders', label: 'orders-sample', kind: 'service', status: 'warning' as const, detail: '120 rpm, 2% errors' },
    { id: 'search', label: 'search-sample', kind: 'service', status: 'normal' as const },
    { id: 'db', label: 'orders-db', kind: 'database', status: 'error' as const },
  ];
  const EDGES = [
    { from: 'web', to: 'orders', label: '120 rpm' },
    { from: 'web', to: 'search' },
    { from: 'orders', to: 'db', status: 'error' as const },
  ];

  it('names each service with its status and links, and follows links with the arrow keys', async () => {
    const onSelect = vi.fn();
    const { container } = render(<ServiceMap title="Orders depend on a failing database" summary="Four services." nodes={NODES} edges={EDGES} onSelect={onSelect} />);
    const web = await screen.findByRole('button', { name: /^web-sample\. Service\. Normal/ });
    expect(web).toHaveAccessibleName('web-sample. Service. Normal. 320 rpm. calls orders-sample, search-sample');
    web.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(document.activeElement).toHaveAccessibleName(/^orders-sample\. Service\. Warning/);
    await userEvent.keyboard('{ArrowRight}{Enter}');
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'db' }));
    await userEvent.keyboard('{ArrowLeft}');
    expect(document.activeElement).toHaveAccessibleName(/^orders-sample/);
    // Up and Down move within the column; ELK decides which of the two is on top.
    await userEvent.keyboard('{ArrowDown}');
    if (/^orders-sample/.test(document.activeElement?.getAttribute('aria-label') ?? '')) await userEvent.keyboard('{ArrowUp}');
    expect(document.activeElement).toHaveAccessibleName(/^search-sample/);
    await expectNoAxeViolations(container);
  });

  it('shows the services and their links as a table', async () => {
    render(<ServiceMap title="Service map" summary="Four services." nodes={NODES} edges={EDGES} />);
    await userEvent.click(screen.getByRole('button', { name: 'View as table' }));
    const row = screen.getByRole('row', { name: /^orders-sample/ });
    expect(within(row).getByText('orders-db')).toBeInTheDocument();
    expect(within(row).getByText('web-sample')).toBeInTheDocument();
  });
});

describe('CMP-049 Network topology', () => {
  const DEVICES = [
    { id: 'isp', label: 'ISP uplink', kind: 'internet', status: 'normal' as const, layer: 0 },
    { id: 'fw', label: 'fw-sample-01', kind: 'firewall', status: 'normal' as const, layer: 1 },
    { id: 'core', label: 'core-sw-sample', kind: 'switch', status: 'warning' as const, layer: 2 },
    { id: 'srv', label: 'host-sample-01', kind: 'server', status: 'normal' as const, layer: 3 },
    { id: 'ap', label: 'ap-sample-02', kind: 'access-point', status: 'error' as const, layer: 3 },
  ];
  const LINKS = [
    { from: 'isp', to: 'fw', utilization: 42 },
    { from: 'fw', to: 'core', utilization: 76 },
    { from: 'core', to: 'srv', utilization: 12 },
    { from: 'core', to: 'ap', utilization: 95 },
  ];

  it('places devices in tiers, names their links both ways and marks busy links', async () => {
    const { container } = render(<NetworkTopology title="The access point link is saturated" summary="Five devices." nodes={DEVICES} edges={LINKS} />);
    const core = await screen.findByRole('button', { name: /^core-sw-sample/ });
    expect(core).toHaveAccessibleName('core-sw-sample. Switch. Warning. connected to fw-sample-01, host-sample-01, ap-sample-02');
    expect(screen.getByText('95% used')).toBeInTheDocument();
    expect(container.querySelectorAll('.dt--graph__edge--error')).toHaveLength(1);
    expect(container.querySelectorAll('.dt--graph__edge--warning')).toHaveLength(1);
    expect(container.querySelector('marker')).toBeNull();
    core.focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(document.activeElement).toHaveAccessibleName(/^fw-sample-01/);
    await expectNoAxeViolations(container);
    await userEvent.click(screen.getByRole('button', { name: 'View as table' }));
    expect(screen.getByRole('columnheader', { name: 'Connected to' })).toBeInTheDocument();
  });
});

describe('CMP-050 Uptime bar', () => {
  const PERIODS = [
    { label: '12 Dec', status: 'up' as const },
    { label: '13 Dec', status: 'down' as const, detail: '42 min down' },
    { label: '14 Dec', status: 'maintenance' as const, detail: 'Planned upgrade' },
    { label: '15 Dec', status: 'degraded' as const },
    { label: '16 Dec', status: 'up' as const },
  ];

  it('summarizes the uptime against the target and reads each period with the arrow keys', async () => {
    const { container } = render(
      <div>
        <UptimeBar label="checkout-sample" periods={PERIODS} uptime={99.42} rangeText="last 5 days" target={99.9} />
        <UptimeLegend />
      </div>,
    );
    const bar = screen.getByRole('img', { name: 'checkout-sample' });
    expect(bar).toHaveAccessibleDescription(/checkout-sample: 99\.42% uptime, last 5 days, target 99\.9%\. Down in 1 of 5 periods, degraded in 1\./);
    expect(screen.getByText('Below target 99.9%')).toBeInTheDocument();
    bar.focus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByText('13 Dec: Down, 42 min down')).toBeInTheDocument();
    await userEvent.keyboard('{End}');
    expect(screen.getByText('16 Dec: Up')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-017 Data table, advanced variants', () => {
  type Host = { id: string; name: string; site: string; cpu: number };
  const HOSTS: Host[] = Array.from({ length: 12 }, (_, i) => ({ id: `h${i + 1}`, name: `host-sample-${String(i + 1).padStart(2, '0')}`, site: i % 2 ? 'Jakarta' : 'Surabaya', cpu: (i * 7) % 100 }));
  const HEADERS = [
    { key: 'name' as const, header: 'Host', sortable: true, required: true },
    { key: 'site' as const, header: 'Site' },
    { key: 'cpu' as const, header: 'CPU', align: 'end' as const, sortable: true, sortValue: (r: Host) => r.cpu, hiddenByDefault: true },
  ];

  it('selects rows, runs a batch action, filters, pages and expands', async () => {
    const restart = vi.fn();
    const { container } = render(
      <DataTableAdvanced
        title="Hosts"
        headers={HEADERS}
        rows={HOSTS}
        itemName="hosts"
        batchActions={[{ label: 'Restart', onClick: restart }]}
        renderExpanded={(r) => <p>Details of {r.name}</p>}
        searchLabel="Search hosts"
        columnSettings
        pageSizes={[5, 10]}
      />,
    );
    expect(screen.getAllByRole('row')).toHaveLength(6);
    expect(screen.queryByRole('columnheader', { name: 'CPU' })).toBeNull();
    await expectNoAxeViolations(container);

    await userEvent.click(screen.getByRole('checkbox', { name: 'Select host-sample-01' }));
    await userEvent.click(screen.getByRole('checkbox', { name: 'Select host-sample-02' }));
    expect(screen.getByRole('checkbox', { name: 'Select all 12 hosts' })).toBePartiallyChecked();
    expect(screen.getByText('2 hosts selected', { selector: '.dt--table-batch__count' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Restart' }));
    expect(restart).toHaveBeenCalledWith(['h1', 'h2']);
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('region', { name: 'Batch actions' })).toBeNull();

    await userEvent.type(screen.getByRole('searchbox', { name: 'Search hosts' }), 'Jakarta');
    expect(screen.getByText('6 hosts match', { selector: '[role=status]' })).toBeInTheDocument();
    expect(screen.getByText('1 to 5 of 6 hosts')).toBeInTheDocument();

    const expand = screen.getByRole('button', { name: 'Show details of host-sample-02' });
    await userEvent.click(expand);
    expect(expand).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Details of host-sample-02')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Columns' }));
    expect(screen.getByRole('checkbox', { name: 'Host' })).toBeDisabled();
    await userEvent.click(screen.getByRole('checkbox', { name: 'CPU' }));
    expect(screen.getByRole('columnheader', { name: 'CPU' })).toBeInTheDocument();
  });
});

describe('Toast, text area, slider and user menu', () => {
  function Shower() {
    const toast = useToast();
    return (
      <>
        <button type="button" onClick={() => toast.show({ kind: 'success', title: 'Maintenance started', body: 'On 2 hosts.', timeout: 1000 })}>
          Start
        </button>
        <button type="button" onClick={() => toast.show({ kind: 'error', title: 'Restart failed', body: 'host-sample-03 did not answer.' })}>
          Fail
        </button>
      </>
    );
  }

  it('announces toasts, closes a success toast after its timeout and keeps an error', async () => {
    vi.useFakeTimers();
    const { container } = render(
      <ToastProvider>
        <Shower />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.click(screen.getByRole('button', { name: 'Fail' }));
    const region = screen.getByRole('region', { name: 'Notifications' });
    expect(within(region).getByRole('status')).toHaveTextContent('Success: Maintenance started. On 2 hosts.');
    expect(within(region).getByRole('alert')).toHaveTextContent('Error: Restart failed. host-sample-03 did not answer.');
    act(() => vi.advanceTimersByTime(1200));
    expect(within(region).getAllByRole('listitem')).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: 'Close notification: Restart failed' }));
    expect(within(region).queryAllByRole('listitem')).toHaveLength(0);
    vi.useRealTimers();
    await expectNoAxeViolations(container);
  });

  it('counts characters in a text area and flags text over the limit', async () => {
    const { container } = render(<TextArea label="Notes" maxCount={20} helperText="Visible to the on-call team." />);
    const box = screen.getByRole('textbox', { name: 'Notes' });
    await userEvent.type(box, 'Restarted after patch');
    expect(screen.getByText('21/20')).toBeInTheDocument();
    expect(box).toHaveAttribute('aria-invalid', 'true');
    expect(box).toHaveAccessibleDescription(/Use 20 characters or fewer\. Remove 1\./);
    await expectNoAxeViolations(container);
  });

  it('keeps the slider and its number field in step and rejects values out of range', async () => {
    const onChange = vi.fn();
    const { container } = render(<Slider label="Alert threshold" min={50} max={100} step={5} defaultValue={70} formatValue={(v) => `${v}%`} onChange={onChange} />);
    const range = screen.getByRole('slider', { name: 'Alert threshold' });
    expect(range).toHaveAttribute('aria-valuetext', '70%');
    range.focus();
    fireEvent.change(range, { target: { value: '85' } });
    expect(screen.getByRole('spinbutton', { name: 'Alert threshold' })).toHaveValue(85);
    const field = screen.getByRole('spinbutton', { name: 'Alert threshold' });
    await userEvent.clear(field);
    await userEvent.type(field, '120');
    expect(field).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Enter a value from 50% to 100%.')).toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith(85);
    await expectNoAxeViolations(container);
  });

  it('opens the user menu with the signed in user and account actions', async () => {
    const signOut = vi.fn();
    const { container } = render(<HeaderUserMenu name="Rina Hartono (sample)" detail="SOC analyst" items={[{ label: 'Profile' }, { label: 'Sign out', onSelect: signOut, divider: true }]} />);
    const trigger = screen.getByRole('button', { name: 'User menu, Rina Hartono (sample)' });
    expect(trigger).toHaveTextContent('RH');
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('menu', { name: /Rina Hartono \(sample\)\s*SOC analyst/ })).toBeInTheDocument();
    expect(document.activeElement).toHaveTextContent('Profile');
    await expectNoAxeViolations(container);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(signOut).toHaveBeenCalled();
    expect(document.activeElement).toBe(trigger);
  });
});

describe('CMP-039 Sparkline with missing values', () => {
  it('closes the area of each run under that run only and keeps the gap', () => {
    const { container } = render(<Sparkline label="Error rate" values={[4, 3, null, 2, 1]} area width={50} height={20} />);
    const areas = [...container.querySelectorAll('.dt--sparkline__area')].map((p) => p.getAttribute('d'));
    expect(areas).toHaveLength(2);
    // Run one spans x 1 to 13, run two x 37 to 49; neither area reaches across the gap.
    expect(areas[0]).toMatch(/L13,20L1,20Z$/);
    expect(areas[1]).toMatch(/^M37,.*L49,20L37,20Z$/);
    expect(container.querySelectorAll('.dt--sparkline__line')).toHaveLength(2);
  });
});
