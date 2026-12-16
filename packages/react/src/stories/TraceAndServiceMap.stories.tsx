import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_ServiceMap as ServiceMap, preview_TraceWaterfall as TraceWaterfall, type GraphEdge, type GraphNode, type TopologyProps, type TraceSpan, type TraceWaterfallProps } from '../index';

// CMP-047 Trace waterfall and CMP-048 Service map (Preview). All data is sample data.
const SPANS: TraceSpan[] = [
  { id: 't1', name: 'POST /api/checkout', service: 'web-sample', start: 0, duration: 1240 },
  { id: 't2', parentId: 't1', name: 'placeOrder', service: 'checkout-sample', start: 8, duration: 1210 },
  { id: 't3', parentId: 't2', name: 'reserveItems', service: 'inventory-sample', start: 20, duration: 85 },
  { id: 't4', parentId: 't3', name: 'publish item.reserved', service: 'events-queue', start: 70, duration: 6 },
  { id: 't5', parentId: 't2', name: 'INSERT orders', service: 'orders-db', start: 110, duration: 32 },
  { id: 't6', parentId: 't2', name: 'charge', service: 'payments-sample', start: 150, duration: 1050, status: 'error' },
  { id: 't7', parentId: 't6', name: 'POST /v1/charges', service: 'payment-provider', start: 160, duration: 1000, status: 'error' },
  { id: 't8', parentId: 't6', name: 'retry POST /v1/charges', service: 'payment-provider', start: 1165, duration: 30 },
];
const NODES: GraphNode[] = [
  { id: 'web', label: 'web-sample', kind: 'service', status: 'normal', detail: '410 rpm, 0.1% errors' },
  { id: 'checkout', label: 'checkout-sample', kind: 'service', status: 'warning', detail: '96 rpm, p95 1.2 s' },
  { id: 'search', label: 'search-sample', kind: 'service', status: 'normal', detail: '240 rpm' },
  { id: 'payments', label: 'payments-sample', kind: 'service', status: 'error', detail: '90 rpm, 6% errors' },
  { id: 'inventory', label: 'inventory-sample', kind: 'service', status: 'normal', detail: '150 rpm' },
  { id: 'db', label: 'orders-db', kind: 'database', status: 'normal', detail: 'PostgreSQL' },
  { id: 'events', label: 'events-queue', kind: 'queue', status: 'normal', detail: '1.2k messages/min' },
  { id: 'provider', label: 'payment-provider', kind: 'external', status: 'error', detail: 'Timeouts since 09:02' },
];
const EDGES: GraphEdge[] = [
  { from: 'web', to: 'checkout', label: '96 rpm' },
  { from: 'web', to: 'search', label: '240 rpm' },
  { from: 'checkout', to: 'payments', label: '90 rpm', status: 'warning' },
  { from: 'checkout', to: 'inventory' },
  { from: 'checkout', to: 'db' },
  { from: 'inventory', to: 'events' },
  { from: 'payments', to: 'provider', label: '6% errors', status: 'error' },
];

function Demo() {
  const [service, setService] = useState<string | null>('checkout');
  const [span, setSpan] = useState<string | null>('t6');
  return (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)' }}>
      <ServiceMap
        title="Checkout slows down because payments time out"
        summary="Eight services; the payment provider times out."
        nodes={NODES}
        edges={EDGES}
        selectedId={service}
        onSelect={(n) => setService(n.id)}
      />
      <TraceWaterfall label="Trace of POST /api/checkout" spans={SPANS} selectedId={span} onSelect={(s) => setSpan(s.id)} />
    </div>
  );
}

const meta = {
  title: 'Preview/Trace waterfall and service map',
  component: Demo,
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// Playgrounds: the service map and the trace waterfall, with their props as controls (CON-003).
export const ServiceMapPlayground: StoryObj<TopologyProps> = {
  name: 'Service map playground',
  args: { title: 'Checkout slows down because payments time out', summary: 'Eight services; the payment provider times out.', nodes: NODES, edges: EDGES, selectedId: 'checkout', headingLevel: 3 },
  argTypes: {
    nodes: { control: 'object' },
    edges: { control: 'object' },
    selectedId: { control: 'select', options: [null, ...NODES.map((n) => n.id)] },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4] },
    onSelect: { control: false },
  },
  render: (args) => <ServiceMap {...args} />,
};
export const TraceWaterfallPlayground: StoryObj<TraceWaterfallProps> = {
  name: 'Trace waterfall playground',
  args: { label: 'Trace of POST /api/checkout', spans: SPANS, selectedId: 't6' },
  argTypes: { spans: { control: 'object' }, selectedId: { control: 'select', options: [null, ...SPANS.map((s) => s.id)] }, onSelect: { control: false }, services: { control: 'object' } },
  render: (args) => <TraceWaterfall {...args} />,
};
