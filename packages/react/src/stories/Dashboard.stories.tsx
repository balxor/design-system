import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Chart as Chart } from '../index';
import { preview_DashboardGrid as DashboardGrid, preview_DonutChart as DonutChart, preview_Meter as Meter, preview_Widget as Widget, type DashboardItem, type WidgetProps } from '../index';

// CMP-043 Dashboard grid and CMP-044 Widget (Preview). All data is sample data.
const HOURS = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'];

const LAYOUT: DashboardItem[] = [
  { id: 'latency', title: 'Response time', width: 8 },
  { id: 'errors', title: 'Errors by service', width: 4 },
  { id: 'usage', title: 'Resource use', width: 4 },
  { id: 'throughput', title: 'Throughput', width: 4 },
  { id: 'failed', title: 'Failed checks', width: 4 },
];

function render(id: string) {
  switch (id) {
    case 'latency':
      return (
        <Widget
          title="Response time crossed the SLO at 12:00"
          subtitle="p95 in ms, last 24 hours, sample data"
          updatedText="Updated 10:42"
          onRefresh={() => {}}
          expandable
          actions={[{ label: 'View traces' }, { label: 'Download data' }]}
        >
          <Chart
            type="line"
            title="Response time crossed the SLO at 12:00"
            titleHidden
            summary="p95 response time rose above 300 ms at 12:00."
            categories={HOURS}
            series={[{ name: 'p95', values: [210, 200, 260, 380, 290, 240] }]}
            valueTitle="ms"
            height={180}
            thresholds={[{ value: 300, label: 'SLO 300 ms' }]}
          />
        </Widget>
      );
    case 'errors':
      return (
        <Widget title="Checkout has most errors" subtitle="Errors, last hour, sample data">
          <DonutChart
            title="Checkout has most errors"
            titleHidden
            summary="Checkout 42, search 18, login 9."
            totalLabel="Errors"
            size={120}
            data={[
              { name: 'Checkout', value: 42 },
              { name: 'Search', value: 18 },
              { name: 'Login', value: 9 },
            ]}
          />
        </Widget>
      );
    case 'usage':
      return (
        <Widget title="Resource use" subtitle="Cluster sample-01" updatedText="Updated 10:31" stale>
          <div style={{ display: 'grid', gap: 'var(--dt-spacing-05)' }}>
            <Meter label="CPU" value={64} warningAt={75} errorAt={90} />
            <Meter label="Memory" value={81} warningAt={75} errorAt={90} />
          </div>
        </Widget>
      );
    case 'throughput':
      return (
        <Widget title="Throughput" subtitle="Requests per minute" status="loading">
          {null}
        </Widget>
      );
    default:
      return <Widget title="Failed checks" status="error" errorText="The check service did not answer." onRetry={() => {}} />;
  }
}

function Board({ editing }: { editing: boolean }) {
  const [items, setItems] = useState(LAYOUT);
  return (
    <div style={{ padding: 'var(--dt-spacing-05)', background: 'var(--dt-background)' }}>
      <DashboardGrid
        label="Service health widgets"
        items={items}
        onLayoutChange={setItems}
        editing={editing}
        onRemove={(id) => setItems(items.filter((i) => i.id !== id))}
        renderItem={(i) => render(i.id)}
      />
    </div>
  );
}

const meta = {
  title: 'Preview/Dashboard',
  component: Board,
  args: { editing: false },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Board>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Editing: Story = { args: { editing: true } };
export const Playground: Story = {};
/** Widget on its own, with its props as controls (CON-003). */
export const WidgetPlayground: StoryObj<WidgetProps> = {
  name: 'Widget playground',
  args: {
    title: 'CPU on host-sample-01',
    subtitle: 'Last 15 minutes',
    headingLevel: 3,
    status: 'ready',
    errorText: 'The metrics service did not answer. Try again in a minute.',
    emptyText: 'No host reports CPU yet. Install the agent to see data.',
    updatedText: 'Updated 10:42',
    stale: false,
    expandable: true,
    actions: [{ label: 'View details' }, { label: 'Download data' }],
  },
  argTypes: { status: { control: 'inline-radio', options: ['ready', 'loading', 'error', 'empty'] }, headingLevel: { control: 'inline-radio', options: [2, 3, 4] }, actions: { control: 'object' }, onRetry: { control: false }, onRefresh: { control: false }, children: { control: false } },
  render: (args) => (
    <div style={{ maxInlineSize: '24rem' }}>
      <Widget {...args} onRefresh={() => undefined} onRetry={() => undefined}>
        <Meter label="CPU on host-sample-01" value={42} />
      </Widget>
    </div>
  ),
};
