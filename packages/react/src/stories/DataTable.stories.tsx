import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  preview_DataTable as DataTable,
  preview_Search as Search,
  preview_SeverityIndicator as SeverityIndicator,
  preview_StatusIndicator as StatusIndicator,
  type DataTableHeader,
  type SeverityLevel,
  type StatusKind,
} from '../index';

// CMP-017 Data table
interface Row {
  id: string;
  name: string;
  host: string;
  detected: string;
  level: SeverityLevel;
  rank: number;
  status: string;
  kind: StatusKind;
}

const ROWS: Row[] = [
  { id: '1', name: 'Credential dumping (sample rule A)', host: 'host-sample-01', detected: '2026-12-15 09:12', level: 'critical', rank: 4, status: 'Investigating', kind: 'warning' },
  { id: '2', name: 'Suspicious login location (sample rule B)', host: 'host-sample-07', detected: '2026-12-15 08:40', level: 'high', rank: 3, status: 'New', kind: 'neutral' },
  { id: '3', name: 'Outdated TLS version (sample rule C)', host: 'host-sample-12', detected: '2026-12-14 22:05', level: 'medium', rank: 2, status: 'Contained', kind: 'success' },
  { id: '4', name: 'Port scan from internal host (sample rule D)', host: 'host-sample-03', detected: '2026-12-14 17:31', level: 'low', rank: 1, status: 'New', kind: 'neutral' },
];

const HEADERS: DataTableHeader<Row>[] = [
  { key: 'level', header: 'Severity', sortable: true, sortValue: (r) => r.rank, render: (r) => <SeverityIndicator level={r.level} /> },
  { key: 'name', header: 'Alert', sortable: true },
  { key: 'host', header: 'Host', sortable: true },
  { key: 'detected', header: 'Detected', sortable: true },
  { key: 'status', header: 'Status', render: (r) => <StatusIndicator kind={r.kind}>{r.status}</StatusIndicator> },
];

const meta = {
  title: 'Preview/Data table',
  component: DataTable<Row>,
  args: { title: 'Open alerts', description: 'Sorted by severity, then by detection time.', headers: HEADERS, rows: ROWS, size: 'md', loading: false, initialSort: { key: 'level', direction: 'descending' } },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, headers: { control: false }, rows: { control: false } },
} satisfies Meta<typeof DataTable<Row>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [query, setQuery] = useState('');
    const rows = ROWS.filter((r) => `${r.name} ${r.host}`.toLowerCase().includes(query.toLowerCase()));
    return (
      <DataTable
        {...args}
        rows={rows}
        toolbar={<Search label="Search alerts" placeholder="Search by alert or host" value={query} onChange={setQuery} />}
        emptyState={<p>No alerts match "{query}". Clear the search to see all open alerts.</p>}
      />
    );
  },
};

export const Playground: Story = {};

export const Loading: Story = { args: { loading: true } };

export const Empty: Story = { args: { rows: [], emptyState: <p>No open alerts. New alerts appear here as soon as a detection rule matches.</p> } };
