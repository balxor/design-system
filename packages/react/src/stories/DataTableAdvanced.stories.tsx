import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_PropertyList as PropertyList } from '../index';
import { preview_DataTableAdvanced as DataTableAdvanced, type DataTableAdvancedHeader } from '../index';

// CMP-017 Data table, advanced variants (Preview). All data is sample data.
type Alert = { id: string; name: string; host: string; severity: string; score: number; owner: string };
const SEVERITIES = ['Critical', 'High', 'Medium', 'Low'];
const ALERTS: Alert[] = Array.from({ length: 23 }, (_, i) => ({
  id: `a${i + 1}`,
  name: ['Brute force sign-in', 'Unusual outbound traffic', 'Malware signature', 'Privilege change'][i % 4],
  host: `host-sample-${String((i % 9) + 1).padStart(2, '0')}`,
  severity: SEVERITIES[i % 4],
  score: 98 - i * 3,
  owner: i % 3 ? 'SOC tier 1 (sample)' : 'Unassigned',
}));
const HEADERS: DataTableAdvancedHeader<Alert>[] = [
  { key: 'name', header: 'Alert', sortable: true, required: true },
  { key: 'host', header: 'Host', sortable: true },
  { key: 'severity', header: 'Severity', sortable: true, sortValue: (a) => SEVERITIES.indexOf(a.severity) },
  { key: 'score', header: 'Risk score', align: 'end', sortable: true, sortValue: (a) => a.score },
  { key: 'owner', header: 'Owner', hiddenByDefault: true },
];

const meta = {
  title: 'Preview/Data table advanced',
  component: DataTableAdvanced<Alert>,
  args: {
    title: 'Open alerts',
    description: 'Alerts from the last 24 hours, sample data.',
    headers: HEADERS,
    rows: ALERTS,
    itemName: 'alerts',
    searchLabel: 'Search alerts',
    columnSettings: true,
    pageSizes: [10, 25],
    batchActions: [
      { label: 'Assign', onClick: () => undefined },
      { label: 'Close', onClick: () => undefined },
    ],
    renderExpanded: (a: Alert) => (
      <PropertyList
        items={[
          { label: 'Host', value: a.host, code: true },
          { label: 'Owner', value: a.owner },
          { label: 'Risk score', value: String(a.score) },
        ]}
      />
    ),
  },
  argTypes: { headers: { control: false }, rows: { control: false }, renderExpanded: { control: false }, batchActions: { control: false } },
} satisfies Meta<typeof DataTableAdvanced<Alert>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SelectedRows: Story = { args: { selectedIds: ['a1', 'a3'] } };
export const StickyHeader: Story = { args: { pageSizes: undefined, scrollHeight: '20rem', size: 'sm' } };
export const Loading: Story = { args: { loading: true } };

// Columns the user arranges, with one pinned column.
type WideAlert = Alert & { category: string; source: string; address: string; site: string; seen: string };
const WIDE_ALERTS: WideAlert[] = ALERTS.slice(0, 8).map((a, i) => ({
  ...a,
  category: ['Credential access', 'Exfiltration', 'Execution', 'Privilege escalation'][i % 4],
  source: ['Identity provider', 'Network sensor', 'Endpoint agent', 'Audit log'][i % 4],
  address: `192.0.2.${10 + i}`,
  site: ['Jakarta', 'Surabaya', 'Bandung'][i % 3],
  seen: `2026-12-15 0${i + 1}:12`,
}));
const WIDE: DataTableAdvancedHeader<WideAlert>[] = [
  { key: 'name', header: 'Alert', sortable: true, required: true, pinned: true, width: 224 },
  { key: 'host', header: 'Host', sortable: true, width: 168 },
  { key: 'severity', header: 'Severity', sortable: true, sortValue: (a) => SEVERITIES.indexOf(a.severity), width: 128 },
  { key: 'score', header: 'Risk score', align: 'end', sortable: true, sortValue: (a) => a.score, width: 136 },
  { key: 'owner', header: 'Owner', width: 184 },
  { key: 'category', header: 'Category', sortable: true, width: 184 },
  { key: 'source', header: 'Source', sortable: true, width: 168 },
  { key: 'address', header: 'Address', width: 136 },
  { key: 'site', header: 'Site', sortable: true, width: 128 },
  { key: 'seen', header: 'First seen', sortable: true, width: 176 },
];
export const ArrangedColumns: StoryObj = {
  render: () => (
    <DataTableAdvanced
      title="Open alerts"
      description="Drag the edge of a column header, or use Columns to move and pin columns."
      headers={WIDE}
      rows={WIDE_ALERTS}
      itemName="alerts"
      searchLabel="Search alerts"
      batchActions={[{ label: 'Assign to me', onClick: () => undefined }]}
      columnSettings
      resizableColumns
      reorderColumns
      pinColumns
    />
  ),
};

// Ten thousand rows. Only the rows in view are in the document.
const MANY: Alert[] = Array.from({ length: 10000 }, (_, i) => ({
  id: `m${i + 1}`,
  name: `${['Brute force sign-in', 'Unusual outbound traffic', 'Malware signature', 'Privilege change'][i % 4]} ${i + 1}`,
  host: `host-sample-${String((i % 90) + 1).padStart(2, '0')}`,
  severity: SEVERITIES[(i * 7) % 4],
  score: (i * 37) % 100,
  owner: i % 3 ? 'SOC tier 1 (sample)' : 'Unassigned',
}));
export const ThousandsOfRows: Story = {
  args: { title: 'All alerts', description: '10,000 alerts from the last 30 days, sample data.', rows: MANY, pageSizes: undefined, renderExpanded: undefined, batchActions: undefined, scrollHeight: '24rem', size: 'sm', virtual: true },
};

// The star pins an alert the analyst follows. Pinned alerts come first and keep the sort order among themselves.
export const PinnedRows: Story = { args: { pinRows: true, defaultPinnedRowIds: ['a3', 'a5'], pinnedRowsFirst: true } };

export const GroupedRows: Story = { args: { rows: ALERTS.slice(0, 10), pageSizes: undefined, renderExpanded: undefined, groupBy: 'severity' } };

type Device = { id: string; name: string; type: string; address: string; use: number; parts?: Device[] };
const DEVICES: Device[] = [
  {
    id: 'd1',
    name: 'core-sample-01',
    type: 'Router',
    address: '192.0.2.1',
    use: 64,
    parts: [
      { id: 'd1a', name: 'xe-0/0/1', type: 'Interface', address: '192.0.2.5', use: 81, parts: [{ id: 'd1a1', name: 'xe-0/0/1.100', type: 'Subinterface', address: '198.51.100.1', use: 44 }] },
      { id: 'd1b', name: 'xe-0/0/2', type: 'Interface', address: '192.0.2.9', use: 47 },
    ],
  },
  { id: 'd2', name: 'edge-sample-01', type: 'Firewall', address: '192.0.2.20', use: 38, parts: [{ id: 'd2a', name: 'ge-0/0/0', type: 'Interface', address: '192.0.2.21', use: 38 }] },
  { id: 'd3', name: 'access-sample-04', type: 'Switch', address: '192.0.2.34', use: 12 },
];
const DEVICE_HEADERS: DataTableAdvancedHeader<Device>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'type', header: 'Type', sortable: true },
  { key: 'address', header: 'Address' },
  { key: 'use', header: 'Bandwidth (%)', align: 'end', sortable: true, sortValue: (d) => d.use },
];
export const NestedRows: StoryObj = {
  render: () => <DataTableAdvanced title="Network devices" description="Open a device to see its interfaces, sample data." headers={DEVICE_HEADERS} rows={DEVICES} itemName="devices" searchLabel="Search devices and interfaces" getSubRows={(d) => d.parts} />,
};

export const EditableCells: StoryObj = {
  render: function Render() {
    const [rows, setRows] = useState(ALERTS.slice(0, 5));
    return (
      <DataTableAdvanced
        title="Alert triage"
        description="Select a value in Severity, Risk score or Owner to change it, sample data."
        headers={[
          { key: 'name', header: 'Alert' },
          { key: 'host', header: 'Host' },
          { key: 'severity', header: 'Severity', edit: { type: 'select', options: SEVERITIES } },
          { key: 'score', header: 'Risk score', align: 'end', edit: { type: 'number', validate: (v) => (Number(v) < 0 || Number(v) > 100 ? 'Enter a score from 0 to 100' : undefined) } },
          { key: 'owner', header: 'Owner', edit: { validate: (v) => (v.trim() ? undefined : 'Enter an owner') } },
        ]}
        rows={rows}
        itemName="alerts"
        onCellEdit={(row, key, value) => setRows((all) => all.map((r) => (r.id === row.id ? { ...r, [key]: key === 'score' ? Number(value) : value } : r)))}
      />
    );
  },
};

export const Playground: Story = {};
