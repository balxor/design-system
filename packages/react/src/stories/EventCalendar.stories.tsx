import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_EventCalendar as EventCalendar, type CalendarEvent } from '../index';

// CMP-071 Event calendar. All data is sample data.
const EVENTS: CalendarEvent[] = [
  { id: 'a', title: 'Firewall upgrade', start: '2026-12-09', end: '2026-12-11', category: 'change' },
  { id: 'b', title: 'Backup test', start: '2026-12-09T22:00', end: '2026-12-09T23:30', category: 'change' },
  { id: 'c', title: 'On call: Rina Hartono', start: '2026-12-07', end: '2026-12-13', category: 'oncall' },
  { id: 'd', title: 'On call: Budi Santoso', start: '2026-12-14', end: '2026-12-20', category: 'oncall' },
  { id: 'e', title: 'Renew gateway certificates', start: '2026-12-16T10:00', end: '2026-12-16T11:00', category: 'change' },
  { id: 'f', title: 'Database switch', start: '2026-12-16T21:00', end: '2026-12-17T02:00', category: 'change' },
  { id: 'g', title: 'Vendor review', start: '2026-12-16T14:00', end: '2026-12-16T15:00', category: 'meeting' },
  { id: 'h', title: 'Phishing exercise', start: '2026-12-16T09:00', category: 'meeting' },
  { id: 'i', title: 'Change freeze', start: '2026-12-24', end: '2027-01-03', category: 'freeze' },
  { id: 'j', title: 'Monthly report', start: '2026-12-02T09:00', end: '2026-12-02T10:00', category: 'meeting' },
];
const CATEGORIES = [{ id: 'change', label: 'Change' }, { id: 'oncall', label: 'On call' }, { id: 'meeting', label: 'Meeting' }, { id: 'freeze', label: 'Change freeze' }];

const meta = {
  title: 'Preview/Event calendar',
  component: EventCalendar,
  args: { label: 'Change calendar (sample)', events: EVENTS, categories: CATEGORIES, today: '2026-12-15', defaultView: 'month' },
  argTypes: {
    defaultView: { control: 'inline-radio', options: ['month', 'week', 'list'] },
    locale: { control: 'select', options: [undefined, 'en-GB', 'en-US', 'id-ID'] },
    events: { control: 'object' },
    categories: { control: 'object' },
  },
  render: (args) => {
    const [selected, setSelected] = useState<string | null>(null);
    return <EventCalendar {...args} selectedId={selected} onSelect={(e) => setSelected(e.id)} />;
  },
} satisfies Meta<typeof EventCalendar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Week: Story = { args: { defaultView: 'week' } };
export const List: Story = { args: { defaultView: 'list' } };
export const MoreEvents: Story = { play: async ({ canvasElement }) => canvasElement.querySelector<HTMLElement>('[data-more]')?.click() };
export const IndonesianLocale: Story = { args: { locale: 'id-ID' } };
export const NoEvents: Story = { args: { events: [], defaultView: 'list' } };
export const Playground: Story = {};
