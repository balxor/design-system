import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_SankeyChart as SankeyChart } from '../index';

// CMP-063 Sankey chart (Labs). All data is sample data.
const meta = {
  title: 'Preview/Sankey chart',
  component: SankeyChart,
  args: {
    title: 'Traffic between network zones, last 24 hours (sample)',
    summary: 'Most traffic goes from the office network through the firewall to the data center.',
    valueTitle: 'Traffic (GB)',
    nodes: [
      { id: 'office', label: 'Office' },
      { id: 'branch', label: 'Branches' },
      { id: 'vpn', label: 'VPN' },
      { id: 'fw', label: 'Firewall' },
      { id: 'proxy', label: 'Proxy' },
      { id: 'dc', label: 'Data center' },
      { id: 'cloud', label: 'Cloud' },
      { id: 'internet', label: 'Internet' },
      { id: 'blocked', label: 'Blocked' },
    ],
    flows: [
      { from: 'office', to: 'fw', value: 420 },
      { from: 'office', to: 'proxy', value: 180 },
      { from: 'branch', to: 'fw', value: 210 },
      { from: 'vpn', to: 'fw', value: 90 },
      { from: 'fw', to: 'dc', value: 480 },
      { from: 'fw', to: 'cloud', value: 205 },
      { from: 'fw', to: 'blocked', value: 35 },
      { from: 'proxy', to: 'internet', value: 168 },
      { from: 'proxy', to: 'blocked', value: 12 },
    ],
  },
  argTypes: { nodes: { control: 'object' }, flows: { control: 'object' } },
} satisfies Meta<typeof SankeyChart>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const TwoColumns: Story = {
  args: {
    title: 'Alerts by source and result, last 7 days (sample)',
    summary: 'The endpoint agent created most alerts. Analysts closed most of them as false positives.',
    valueTitle: 'Alerts',
    height: 240,
    nodes: [
      { id: 'edr', label: 'Endpoint agent' },
      { id: 'nids', label: 'Network sensor' },
      { id: 'mail', label: 'Mail gateway' },
      { id: 'fp', label: 'False positive' },
      { id: 'tp', label: 'Incident' },
      { id: 'open', label: 'Open' },
    ],
    flows: [
      { from: 'edr', to: 'fp', value: 310 },
      { from: 'edr', to: 'tp', value: 42 },
      { from: 'edr', to: 'open', value: 58 },
      { from: 'nids', to: 'fp', value: 160 },
      { from: 'nids', to: 'open', value: 24 },
      { from: 'mail', to: 'fp', value: 45 },
      { from: 'mail', to: 'tp', value: 18 },
    ],
  },
};
export const Loading: Story = { args: { loading: true } };
export const Playground: Story = {};
