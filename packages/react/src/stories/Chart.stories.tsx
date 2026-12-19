import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_BoxPlot as BoxPlot, preview_Chart as Chart, preview_ScatterPlot as ScatterPlot } from '../index';

// CMP-036 Chart (Preview). All data is sample data.
const HOURS = ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'];

const meta = {
  title: 'Preview/Chart',
  component: Chart,
  args: {
    type: 'line',
    title: 'Critical alerts peaked at 08:00',
    subtitle: 'Alerts per 2 hours, last 24 hours, sample data',
    summary: 'Critical alerts rose from 0 to 6 between 04:00 and 08:00 and fell back to 1 by 22:00. High alerts stayed between 2 and 5.',
    categories: HOURS,
    series: [
      { name: 'Critical', values: [0, 0, 1, 3, 6, 4, 2, 2, 1, 1, null, 1] },
      { name: 'High', values: [2, 3, 2, 4, 5, 5, 3, 4, 2, 3, null, 2] },
    ],
    valueTitle: 'Alerts',
    loading: false,
  },
  argTypes: { type: { control: 'inline-radio', options: ['line', 'step', 'area', 'stacked-area', 'bar', 'stacked-bar', 'histogram', 'combination'] }, series: { control: false }, categories: { control: false } },
  render: (args) => (
    <div style={{ maxInlineSize: 'var(--dt-width-overlay-lg)' }}>
      <Chart {...args} />
    </div>
  ),
} satisfies Meta<typeof Chart>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Bar: Story = {
  args: {
    type: 'bar',
    title: 'Phishing is the most common alert type',
    subtitle: 'Open alerts by type, sample data',
    summary: 'Phishing has 14 open alerts, malware 9, misconfiguration 6 and policy violation 3.',
    categories: ['Phishing', 'Malware', 'Misconfiguration', 'Policy violation'],
    series: [{ name: 'Open alerts', values: [14, 9, 6, 3] }],
  },
};

export const StackedArea: Story = {
  args: {
    type: 'stacked-area',
    title: 'Outbound traffic doubled after 08:00',
    subtitle: 'Gbit/s per 2 hours, last 24 hours, sample data',
    summary: 'Total outbound traffic rose from about 2 to about 4 Gbit/s after 08:00. Web traffic is the largest part.',
    series: [
      { name: 'Web', values: [1.2, 1.1, 1, 1.4, 2.4, 2.6, 2.5, 2.4, 2.2, 2, 1.6, 1.3] },
      { name: 'Backup', values: [0.6, 0.8, 0.9, 0.5, 0.6, 0.7, 0.7, 0.6, 0.6, 0.7, 0.8, 0.9] },
      { name: 'Other', values: [0.3, 0.3, 0.2, 0.3, 0.6, 0.7, 0.7, 0.6, 0.6, 0.5, 0.4, 0.3] },
    ],
    valueTitle: 'Gbit/s',
    formatValue: (n: number) => n.toFixed(1),
  },
};

export const ThresholdAndEvents: Story = {
  args: {
    type: 'line',
    title: 'Response time crossed the SLO after deploy 4.2.0',
    subtitle: 'p95 response time in ms, last 24 hours, sample data',
    summary: 'p95 response time stayed under 300 ms until deploy 4.2.0 at 10:00, then rose to 420 ms. The rollback at 16:00 brought it back to 250 ms.',
    series: [{ name: 'p95', values: [210, 205, 198, 220, 260, 340, 410, 420, 260, 250, 240, 230] }],
    valueTitle: 'ms',
    thresholds: [{ value: 300, label: 'SLO 300 ms', kind: 'error' }],
    annotations: [
      { index: 5, label: 'Deploy 4.2.0' },
      { index: 8, label: 'Rollback' },
    ],
  },
};

export const Histogram: Story = {
  args: {
    type: 'histogram',
    title: 'Most requests finish under 200 ms',
    subtitle: 'Requests by response time, last hour, sample data',
    summary: 'Most requests take 50 to 200 ms. A long tail of about 300 requests takes more than 500 ms.',
    categories: ['0-50', '50-100', '100-200', '200-300', '300-500', '500-1000', '1000+'],
    series: [{ name: 'Requests', values: [1200, 3400, 2900, 900, 420, 210, 90] }],
    valueTitle: 'Requests',
  },
};

export const SharedCrosshair: Story = {
  render: (args) => {
    const [active, setActive] = useState<number | null>(4);
    return (
      <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)', maxInlineSize: 'var(--dt-width-overlay-lg)' }}>
        <Chart {...args} activeIndex={active} onActiveChange={setActive} />
        <Chart {...args} type="bar" title="Blocked connections followed the alerts" summary="Blocked connections rose with the critical alerts." series={[{ name: 'Blocked connections', values: [12, 10, 14, 30, 64, 48, 22, 20, 16, 15, null, 12] }]} activeIndex={active} onActiveChange={setActive} valueTitle="Connections" />
      </div>
    );
  },
};

export const Loading: Story = { args: { loading: true } };

export const Combination: Story = {
  args: {
    type: 'combination',
    title: 'Closed alerts caught up with new alerts after 14:00',
    subtitle: 'Alerts per 2 hours, last 24 hours, sample data',
    summary: 'New alerts peaked at 24 at 08:00. Closed alerts stayed below new alerts until 14:00 and above them from then on.',
    series: [
      { name: 'New', values: [6, 5, 8, 15, 24, 20, 16, 12, 10, 8, 7, 6] },
      { name: 'Closed', values: [5, 4, 6, 9, 14, 17, 15, 14, 13, 11, 9, 8], as: 'line' },
    ],
  },
};

export const RangeBand: Story = {
  args: {
    title: 'Slow requests got slower from 08:00, typical requests did not',
    subtitle: 'Response time in ms, last 24 hours, sample data',
    summary: 'The median stayed between 110 and 150 ms. The 95th percentile rose from about 220 to 420 ms between 06:00 and 14:00.',
    series: [{ name: 'Median (p50)', values: [112, 110, 111, 118, 130, 142, 150, 148, 132, 124, 118, 114] }],
    ranges: [{ name: 'p50 to p95', low: [112, 110, 111, 118, 130, 142, 150, 148, 132, 124, 118, 114], high: [218, 210, 214, 240, 310, 380, 420, 405, 300, 262, 236, 222] }],
    valueTitle: 'ms',
    formatValue: (n: number) => `${n}`,
  },
};

const HOSTS = Array.from({ length: 36 }, (_, i) => ({ label: `host-sample-${String(i + 1).padStart(2, '0')}`, memory: 22 + ((i * 29) % 70), noise: (i * 47) % 60 }));
export const Scatter: StoryObj = {
  render: () => (
    <div style={{ maxInlineSize: 'var(--dt-width-overlay-lg)' }}>
      <ScatterPlot
        title="Hosts with high memory use answer more slowly"
        subtitle="One point per host, last hour, sample data"
        summary="Response time rises with memory use, from about 100 ms at 25 percent to more than 300 ms at 90 percent. Database hosts are slower than web hosts."
        xTitle="Memory use (%)"
        yTitle="Response time (ms)"
        series={[
          { name: 'Web', points: HOSTS.slice(0, 24).map((h) => ({ label: h.label, x: h.memory, y: Math.round(20 + h.memory * 3 + h.noise) })) },
          { name: 'Database', points: HOSTS.slice(24).map((h) => ({ label: h.label, x: h.memory, y: Math.round(80 + h.memory * 3.6 + h.noise) })) },
        ]}
      />
    </div>
  ),
};

export const Box: StoryObj = {
  render: () => (
    <div style={{ maxInlineSize: 'var(--dt-width-overlay-lg)' }}>
      <BoxPlot
        title="Checkout has the widest spread of response times"
        subtitle="Response time per service, last 24 hours, sample data"
        summary="Checkout has a median of 240 ms and a spread from 120 to 520 ms. Search, catalog and sign-in have medians from 90 to 140 ms."
        valueTitle="Response time (ms)"
        distributions={[
          { category: 'Sign-in', low: 60, q1: 80, median: 95, q3: 120, high: 170, outliers: [240] },
          { category: 'Search', low: 70, q1: 105, median: 140, q3: 190, high: 290 },
          { category: 'Catalog', low: 50, q1: 75, median: 90, q3: 115, high: 160, outliers: [210, 260] },
          { category: 'Checkout', low: 120, q1: 180, median: 240, q3: 340, high: 520, outliers: [690, 740] },
        ]}
      />
    </div>
  ),
};

export const Playground: Story = {};
