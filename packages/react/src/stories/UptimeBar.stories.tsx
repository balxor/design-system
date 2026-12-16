import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_UptimeBar as UptimeBar, preview_UptimeLegend as UptimeLegend, type UptimeBarProps, type UptimePeriod } from '../index';

// CMP-050 Uptime bar (Preview). All data is sample data.
const DAYS = Array.from({ length: 30 }, (_, i) => `${i < 14 ? i + 17 : i - 13} ${i < 14 ? 'Nov' : 'Dec'}`);
const periods = (down: number[], degraded: number[] = [], maintenance: number[] = [], noData: number[] = []): UptimePeriod[] =>
  DAYS.map((label, i) =>
    down.includes(i)
      ? { label, status: 'down', detail: '42 min down' }
      : degraded.includes(i)
        ? { label, status: 'degraded', detail: 'Slow responses for 2 h' }
        : maintenance.includes(i)
          ? { label, status: 'maintenance', detail: 'Planned upgrade' }
          : noData.includes(i)
            ? { label, status: 'no-data' }
            : { label, status: 'up' },
  );

function Group() {
  return (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)', maxInlineSize: '40rem', paddingBlockStart: 'var(--dt-spacing-10)' }}>
      <UptimeBar label="web-sample" periods={periods([], [21])} uptime={99.98} rangeText="last 30 days" target={99.9} />
      <UptimeBar label="checkout-sample" periods={periods([29], [28], [10])} uptime={99.71} rangeText="last 30 days" target={99.9} />
      <UptimeBar label="vpn-gateway-sample" periods={periods([3, 4], [], [], [0, 1])} uptime={97.4} rangeText="last 30 days" />
      <UptimeLegend />
    </div>
  );
}

const meta = {
  title: 'Preview/Uptime bar',
  component: Group,
} satisfies Meta<typeof Group>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// Playground: one uptime bar with its props as controls (CON-003).
export const Playground: StoryObj<UptimeBarProps> = {
  args: { label: 'checkout-sample', periods: periods([29], [28], [10]), uptime: 99.71, rangeText: 'last 30 days', target: 99.9 },
  argTypes: { periods: { control: 'object' } },
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)', maxInlineSize: '40rem', paddingBlockStart: 'var(--dt-spacing-10)' }}>
      <UptimeBar {...args} />
      <UptimeLegend />
    </div>
  ),
};
