import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_NetworkTopology as NetworkTopology, type GraphNode, type NetworkLink } from '../index';

// CMP-049 Network topology (Preview). All data is sample data.
const DEVICES: GraphNode[] = [
  { id: 'isp', label: 'ISP uplink (sample)', kind: 'internet', status: 'normal', detail: '10 Gbit/s', layer: 0 },
  { id: 'fw', label: 'fw-sample-01', kind: 'firewall', status: 'normal', detail: 'CPU 38%', layer: 1 },
  { id: 'rt', label: 'rt-sample-01', kind: 'router', status: 'normal', detail: 'Packet loss 0%', layer: 2 },
  { id: 'core', label: 'core-sw-sample', kind: 'switch', status: 'warning', detail: '2 ports with errors', layer: 3 },
  { id: 'h1', label: 'host-sample-01', kind: 'server', status: 'normal', layer: 4 },
  { id: 'h3', label: 'host-sample-03', kind: 'server', status: 'error', detail: 'Not responding', layer: 4 },
  { id: 'ws', label: 'ws-sample-17', kind: 'workstation', status: 'unknown', detail: 'No data', layer: 4 },
  { id: 'ap', label: 'ap-sample-02', kind: 'access-point', status: 'normal', detail: '42 clients', layer: 4 },
];
const LINKS: NetworkLink[] = [
  { from: 'isp', to: 'fw', utilization: 41 },
  { from: 'fw', to: 'rt', utilization: 44 },
  { from: 'rt', to: 'core', utilization: 58 },
  { from: 'core', to: 'h1', utilization: 22 },
  { from: 'core', to: 'h3', utilization: 93 },
  { from: 'core', to: 'ws' },
  { from: 'core', to: 'ap', utilization: 74 },
];

const meta = {
  title: 'Preview/Network topology',
  component: NetworkTopology,
  args: {
    title: 'The link to host-sample-03 is almost full',
    summary: 'Eight devices from the ISP uplink to the hosts. The link to host-sample-03 is 93% used.',
    nodes: DEVICES,
    edges: LINKS,
    warningAt: 70,
    errorAt: 90,
  },
  argTypes: { nodes: { control: false }, edges: { control: false } },
} satisfies Meta<typeof NetworkTopology>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Playground: Story = {};
