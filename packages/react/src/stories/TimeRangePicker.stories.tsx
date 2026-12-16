import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_AutoRefresh as AutoRefresh, preview_TimeRangePicker as TimeRangePicker, type TimeRange } from '../index';

// CMP-038 Time range picker and auto refresh (Preview).
const ZONES = ['UTC', 'Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura'];

const meta = {
  title: 'Preview/Time range picker',
  component: TimeRangePicker,
  args: { value: { type: 'relative', duration: '1h' }, onChange: () => {}, size: 'md', disabled: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, value: { control: false } },
  render: (args) => {
    const [value, setValue] = useState<TimeRange>(args.value);
    const [zone, setZone] = useState('Asia/Jakarta');
    const [interval, setInterval] = useState(30);
    return (
      <div style={{ display: 'flex', gap: 'var(--dt-spacing-03)', alignItems: 'flex-start', minBlockSize: '28rem' }}>
        <TimeRangePicker {...args} value={value} onChange={setValue} timeZones={ZONES} timeZone={zone} onTimeZoneChange={setZone} />
        <AutoRefresh interval={interval} onIntervalChange={setInterval} onRefresh={() => {}} size={args.size} />
      </div>
    );
  },
} satisfies Meta<typeof TimeRangePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const Absolute: Story = { args: { value: { type: 'absolute', start: '2026-12-15 08:00', end: '2026-12-15 12:00' } } };
export const Playground: Story = {};
