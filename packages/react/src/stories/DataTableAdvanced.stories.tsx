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
export const Playground: Story = {};
