import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Treemap as Treemap } from '../index';

// CMP-070 Treemap. All data is sample data.
const meta = {
  title: 'Preview/Treemap',
  component: Treemap,
  args: {
    title: 'Firewall logs take the most storage (sample)',
    summary: 'Firewall logs take 412 of 1,048 GB. The five largest sources take 88 percent.',
    valueTitle: 'Log volume (GB)',
    itemTitle: 'Source',
    items: [
      { id: 'fw', label: 'Firewall', value: 412 },
      { id: 'dns', label: 'DNS', value: 186 },
      { id: 'proxy', label: 'Web proxy', value: 154 },
      { id: 'edr', label: 'Endpoint agent', value: 98 },
      { id: 'auth', label: 'Sign-in', value: 74 },
      { id: 'mail', label: 'Mail gateway', value: 52 },
      { id: 'vpn', label: 'VPN', value: 38 },
      { id: 'cloud', label: 'Cloud audit', value: 24 },
      { id: 'dhcp', label: 'DHCP', value: 10 },
    ],
  },
  argTypes: { items: { control: 'object' }, groups: { control: 'object' } },
} satisfies Meta<typeof Treemap>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithGroups: Story = {
  args: {
    title: 'The data center uses half of the bandwidth (sample)',
    summary: 'The data center uses 520 of 1,010 GB. Backup is the largest single use.',
    valueTitle: 'Traffic (GB)',
    groupTitle: 'Site',
    itemTitle: 'Application',
    items: undefined,
    groups: [
      { id: 'dc', label: 'Data center', items: [{ id: 'backup', label: 'Backup', value: 240 }, { id: 'db', label: 'Database copy', value: 150 }, { id: 'logs', label: 'Log transfer', value: 90 }, { id: 'other', label: 'Other', value: 40 }] },
      { id: 'hq', label: 'Head office', items: [{ id: 'video', label: 'Video calls', value: 140 }, { id: 'web', label: 'Web', value: 110 }, { id: 'files', label: 'File share', value: 60 }] },
      { id: 'branch', label: 'Branches', items: [{ id: 'erp', label: 'Back office', value: 95 }, { id: 'web2', label: 'Web', value: 55 }, { id: 'voice', label: 'Voice', value: 30 }] },
    ],
  },
};
export const Loading: Story = { args: { loading: true } };
export const Playground: Story = {};
