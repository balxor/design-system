import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_DateTimePicker as DateTimePicker, preview_TimePicker as TimePicker } from '../index';

// CMP-059 Time picker (Labs)
const meta = {
  title: 'Preview/Time picker',
  component: TimePicker,
  args: { label: 'Start time', defaultValue: '14:30' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, locale: { control: 'select', options: [undefined, 'en-US', 'id-ID', 'de-DE', 'ja-JP'] } },
  decorators: [(Story) => <div style={{ maxInlineSize: 400 }}><Story /></div>],
} satisfies Meta<typeof TimePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Limits: Story = { args: { label: 'Maintenance start', defaultValue: '', min: '20:00', max: '23:45', step: 15, helperText: 'From 20:00 to 23:45' } };
export const TwelveHours: Story = { args: { locale: 'en-US' } };
export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <TimePicker label="Error" defaultValue="23:50" invalidText="Enter a time before the report starts at 23:00" />
      <TimePicker label="Disabled" defaultValue="08:00" disabled />
      <TimePicker label="Read-only" defaultValue="08:00" readOnly />
    </div>
  ),
};
export const DateAndTime: Story = {
  render: () => {
    const [value, setValue] = useState('2026-12-20T14:30');
    return (
      <div style={{ display: 'grid', gap: 32 }}>
        <DateTimePicker label="Mute until" value={value} onChange={setValue} min="2026-12-20T14:00" today="2026-12-20" helperText="Times are in WIB (UTC+7)" />
        <DateTimePicker label="Contract ends" defaultValue="2026-12-31T17:00" today="2026-12-20" disabled />
      </div>
    );
  },
};
export const Playground: Story = {};
