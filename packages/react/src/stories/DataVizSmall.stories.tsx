import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  preview_DonutChart as DonutChart,
  preview_Heatmap as Heatmap,
  preview_Meter as Meter,
  preview_Sparkline as Sparkline,
  type DonutChartProps,
  type HeatmapProps,
  type MeterProps,
} from '../index';

// CMP-039 Sparkline, CMP-040 Meter, CMP-041 Donut chart, CMP-042 Heatmap (Preview). All data is sample data.
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, '0')}:00`);
const LOGINS = DAYS.map((_, d) => HOURS.map((__, h) => (d === 2 && h === 3 ? null : Math.round((h >= 8 && h <= 18 ? 20 : 4) * (d === 0 ? 2 : d > 4 ? 0.3 : 1) + ((d * 7 + h * 3) % 9)))));

const meta = {
  title: 'Preview/Data visualization',
  component: Sparkline,
  args: { label: 'Requests per minute, last hour, rising from 120 to 180', values: [120, 128, 125, 140, 138, 150, 162, 158, 170, 180], latest: '180 rpm', area: false },
} satisfies Meta<typeof Sparkline>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-09)', maxInlineSize: '48rem' }}>
      <div style={{ display: 'flex', gap: 'var(--dt-spacing-09)' }}>
        <Sparkline {...args} />
        <Sparkline label="Error rate, last hour, falling from 4% to 1%, one sample missing" values={[4, 3.8, 3.5, null, 2.4, 2, 1.6, 1.2, 1.1, 1]} latest="1.0%" area />
      </div>
      <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)', maxInlineSize: '24rem' }}>
        <Meter label="CPU on host-sample-01" value={42} />
        <Meter label="Disk used on host-sample-04" value={82} warningAt={75} errorAt={90} helperText="Warning at 75%, error at 90%" />
        <Meter label="Licensed endpoints" value={212} max={250} valueText="212 of 250" target={{ value: 225, label: 'Renewal threshold 225' }} />
        <Meter label="Memory on host-sample-09" value={96} warningAt={75} errorAt={90} />
      </div>
      <DonutChart
        title="Most alerts come from endpoint agents"
        summary="Endpoint agents raised 58 alerts, the network sensor 24, email 12 and cloud audit 6."
        totalLabel="Alerts"
        data={[
          { name: 'Endpoint agents', value: 58 },
          { name: 'Network sensor', value: 24 },
          { name: 'Email gateway', value: 12 },
          { name: 'Cloud audit log', value: 6 },
        ]}
      />
      <Heatmap
        title="Failed logins peak on Monday working hours"
        summary="Failed logins are highest on Monday from 08:00 to 18:00 and lowest on weekends."
        valueLabel="Failed logins"
        rows={DAYS}
        columns={HOURS}
        values={LOGINS}
      />
    </div>
  ),
};

/** Sparkline with its props as controls. */
export const Playground: Story = {};
/** Meter with its props as controls (CON-003). */
export const MeterPlayground: StoryObj<MeterProps> = {
  name: 'Meter playground',
  args: { label: 'Disk used on host-sample-04', value: 82, max: 100, warningAt: 75, errorAt: 90, helperText: 'Warning at 75%, error at 90%' },
  argTypes: { target: { control: 'object' } },
  render: (args) => (
    <div style={{ maxInlineSize: '24rem' }}>
      <Meter {...args} />
    </div>
  ),
};
/** Donut chart with its props as controls (CON-003). */
export const DonutChartPlayground: StoryObj<DonutChartProps> = {
  name: 'Donut chart playground',
  args: {
    title: 'Most alerts come from endpoint agents',
    summary: 'Endpoint agents raised 58 alerts, the network sensor 24, email 12 and cloud audit 6.',
    totalLabel: 'Alerts',
    data: [
      { name: 'Endpoint agents', value: 58 },
      { name: 'Network sensor', value: 24 },
      { name: 'Email gateway', value: 12 },
      { name: 'Cloud audit log', value: 6 },
    ],
    headingLevel: 3,
    size: 160,
    titleHidden: false,
  },
  argTypes: { data: { control: 'object' }, headingLevel: { control: 'inline-radio', options: [2, 3, 4] }, formatValue: { control: false } },
  render: (args) => <DonutChart {...args} />,
};
/** Heatmap with its props as controls (CON-003). */
export const HeatmapPlayground: StoryObj<HeatmapProps> = {
  name: 'Heatmap playground',
  args: {
    title: 'Failed logins peak on Monday working hours',
    summary: 'Failed logins are highest on Monday from 08:00 to 18:00 and lowest on weekends.',
    valueLabel: 'Failed logins',
    rows: DAYS,
    columns: HOURS,
    values: LOGINS,
    headingLevel: 3,
    titleHidden: false,
  },
  argTypes: { rows: { control: 'object' }, columns: { control: 'object' }, values: { control: false }, headingLevel: { control: 'inline-radio', options: [2, 3, 4] }, formatValue: { control: false } },
  render: (args) => <Heatmap {...args} />,
};

/** Missing values in line and area sparklines: each run is drawn and filled on its own, and a single value between gaps shows as a dot. */
export const SparklineMissingValues: Story = {
  name: 'Sparkline with missing values',
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)', justifyItems: 'start' }}>
      <Sparkline label="Error rate, one sample missing" values={[4, 3.8, 3.5, null, 2.4, 2, 1.6, 1.2, 1.1, 1]} latest="1.0%" area />
      <Sparkline label="Error rate, two gaps" values={[1, 2, null, null, 3, 3.5, null, 2, 2.5, 4]} latest="4.0%" area />
      <Sparkline label="Error rate, one value between gaps" values={[2, 2.2, null, 3, null, 1.5, 1.8, 2, 2.1, 2.4]} latest="2.4%" area width={160} height={32} />
      <Sparkline label="Requests, one value between gaps" values={[120, 130, null, 150, null, 140, 160]} latest="160 rpm" />
    </div>
  ),
};
