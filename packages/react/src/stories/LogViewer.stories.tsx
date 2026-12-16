import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_LogViewer as LogViewer, type LogEntry } from '../index';

// CMP-046 Log viewer (Preview). All data is sample data.
const MESSAGES: Array<[LogEntry['level'], string, string]> = [
  ['info', 'checkout-sample', 'POST /api/orders 201 in 184 ms'],
  ['info', 'checkout-sample', 'GET /api/cart 200 in 42 ms'],
  ['warn', 'payment-sample', 'Retrying payment provider call, attempt 2 of 3'],
  ['error', 'payment-sample', 'Payment provider timeout after 3000 ms, order sample-1042'],
  ['debug', 'search-sample', 'Cache hit for query key catalog:shoes'],
  ['info', 'search-sample', 'GET /api/search 200 in 96 ms'],
];
const make = (i: number): LogEntry => {
  const [level, source, message] = MESSAGES[i % MESSAGES.length];
  return {
    id: `e${i}`,
    timestamp: `2026-12-16 09:${String(Math.floor(i / 60) % 60).padStart(2, '0')}:${String(i % 60).padStart(2, '0')}.${String((i * 37) % 1000).padStart(3, '0')}`,
    level,
    source,
    message,
    fields: { host: `host-sample-0${(i % 3) + 1}`, trace_id: `4bf92f3577b34da6a3ce929d0e0e${String(4700 + i)}`, region: 'jakarta-sample' },
  };
};
const ENTRIES = Array.from({ length: 2000 }, (_, i) => make(i));

function Viewer({ highlight, live, empty }: { highlight: string; live: boolean; empty: boolean }) {
  const [entries, setEntries] = useState(ENTRIES.slice(0, live ? 40 : 2000));
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!live) return;
    const t = window.setInterval(() => setEntries((e) => (paused ? e : [...e, make(e.length)])), 1500);
    return () => window.clearInterval(t);
  }, [live, paused]);
  return <LogViewer label="Logs of the checkout services" entries={empty ? [] : entries} highlight={highlight} live={live} paused={paused} onPausedChange={setPaused} onFieldFilter={() => {}} />;
}

const meta = {
  title: 'Preview/Log viewer',
  component: Viewer,
  args: { highlight: 'timeout', live: false, empty: false },
} satisfies Meta<typeof Viewer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { empty: true } };
export const Playground: Story = {};
