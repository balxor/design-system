import { preview_Tabs as Tabs } from '../index';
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

export const Playground: Story = {};
