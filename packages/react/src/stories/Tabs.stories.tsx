import { useState } from 'react';
import { ListChecks, Server, ShieldAlert, TriangleAlert } from '@balxor/icons';
import { preview_Tabs as Tabs, type TabItem } from '../index';
import type { Meta, StoryObj } from '@storybook/react-vite';

// CMP-010 Tabs (Preview). All data is sample data.
const TABS = [
  { id: 'alerts', label: 'Alerts', content: <p>6 open alerts (sample).</p> },
  { id: 'incidents', label: 'Incidents', content: <p>3 open incidents (sample).</p> },
  { id: 'assets', label: 'Assets', content: <p>214 endpoints (sample).</p> },
  { id: 'reports', label: 'Reports', disabled: true, content: <p>Reports</p> },
];

const meta = {
  title: 'Preview/Tabs',
  component: Tabs,
  args: { label: 'Security areas', tabs: TABS, variant: 'line', activation: 'automatic' },
  argTypes: { variant: { control: 'inline-radio', options: ['line', 'contained'] }, activation: { control: 'inline-radio', options: ['automatic', 'manual'] }, tabs: { control: false } },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)' }}>
      <Tabs label="Security areas" tabs={TABS} />
      <Tabs label="Security areas, contained" tabs={TABS} variant="contained" />
    </div>
  ),
};

const ICONS = [TriangleAlert, ShieldAlert, Server, ListChecks];
export const Icons: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)' }}>
      <Tabs label="Security areas" tabs={TABS.map((t, i) => ({ ...t, icon: ICONS[i] }))} />
      <Tabs label="Security areas, contained" tabs={TABS.map((t, i) => ({ ...t, icon: ICONS[i] }))} variant="contained" />
    </div>
  ),
};

// Tabs that the user opened. The first one always stays.
export const Closable: Story = {
  render: function Render() {
    const [tabs, setTabs] = useState<TabItem[]>([
      { id: 'all', label: 'All hosts', content: <p>14 hosts (sample).</p> },
      ...['01', '04', '07'].map((n) => ({ id: n, label: `host-sample-${n}`, closable: true, content: <p>Details of host-sample-{n} (sample).</p> })),
    ]);
    return <Tabs label="Open hosts" tabs={tabs} defaultSelectedId="04" onClose={(id) => setTabs((all) => all.filter((t) => t.id !== id))} />;
  },
};

export const ManyTabs: Story = {
  render: () => (
    <Tabs
      label="Hosts"
      defaultSelectedId="h9"
      tabs={Array.from({ length: 16 }, (_, i) => ({ id: `h${i + 1}`, label: `host-sample-${String(i + 1).padStart(2, '0')}`, content: <p>Details of host-sample-{String(i + 1).padStart(2, '0')} (sample).</p> }))}
    />
  ),
};

export const Playground: Story = {};
