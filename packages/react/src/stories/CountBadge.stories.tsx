import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bell, ListChecks, ShieldAlert } from '@balxor/icons';
import { preview_SideNav as SideNav, preview_Tabs as Tabs } from '../index';
import { preview_CountBadge as CountBadge } from '../index';

// CMP-067 Count badge (Labs)
const row = { display: 'flex', alignItems: 'center', gap: 16 } as const;

const meta = {
  title: 'Preview/Count badge',
  component: CountBadge,
  args: { count: 12, label: 'open alerts', kind: 'neutral' },
  argTypes: { kind: { control: 'inline-radio', options: ['neutral', 'alert'] } },
} satisfies Meta<typeof CountBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Kinds: Story = {
  render: () => (
    <div style={row}>
      <CountBadge count={3} label="rules" />
      <CountBadge count={1204} label="events" />
      <CountBadge count={3} label="critical alerts" kind="alert" />
      <CountBadge count={128} label="critical alerts" kind="alert" />
      <CountBadge count={0} label="alerts" showZero />
    </div>
  ),
};
export const InTabs: Story = {
  render: () => (
    <Tabs
      label="Alerts"
      tabs={[
        { id: 'open', label: 'Open', count: 24, countLabel: 'alerts', content: '24 open alerts (sample).' },
        { id: 'mine', label: 'Assigned to me', count: 3, countLabel: 'alerts', content: '3 alerts (sample).' },
        { id: 'closed', label: 'Closed', count: 1180, countLabel: 'alerts', content: '1,180 alerts (sample).' },
      ]}
    />
  ),
};
export const InNavigation: Story = {
  render: () => (
    <div style={{ maxInlineSize: 256 }}>
      <SideNav
        label="Main"
        items={[
          { label: 'Alerts', href: '#alerts', icon: Bell, count: 24, countLabel: 'open alerts', current: true },
          { label: 'Incidents', href: '#incidents', icon: ShieldAlert, count: 2, countLabel: 'open incidents' },
          { label: 'Tasks', href: '#tasks', icon: ListChecks },
        ]}
      />
    </div>
  ),
};
export const Playground: Story = {};
