import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_EventTimeline as EventTimeline, type TimelineEvent } from '../index';

// CMP-056 Event timeline (Preview candidate). All data is sample data.
const EVENTS: TimelineEvent[] = [
  { id: '1', time: '09:12', dateTime: '2026-12-15T09:12+07:00', title: 'Alert raised', actor: 'Sample rule A', status: 'error', description: 'Credential dumping on host-sample-01.', details: 'Process: sample.exe. Parent: shell.exe. User: svc-sample.' },
  { id: '2', time: '09:14', dateTime: '2026-12-15T09:14+07:00', title: 'Assigned to Rina Hartono (sample)', actor: 'Assignment rule' },
  { id: '3', time: '09:31', dateTime: '2026-12-15T09:31+07:00', title: 'Second sign-in from a new address', actor: 'Identity provider', status: 'warning' },
  { id: '4', time: '09:40', dateTime: '2026-12-15T09:40+07:00', title: 'host-sample-01 contained', actor: 'Rina Hartono (sample)', status: 'success', description: 'The host can reach only the management network.' },
];

const meta = {
  title: 'Preview/Event timeline',
  component: EventTimeline,
  args: { label: 'History of incident INC-0042 (sample)', events: EVENTS, headingLevel: 2 },
  argTypes: { events: { control: 'object' } },
  decorators: [(Story) => <div style={{ maxInlineSize: '40rem' }}><Story /></div>],
} satisfies Meta<typeof EventTimeline>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ByDay: Story = {
  name: 'Grouped by day',
  args: {
    events: [
      ...EVENTS.map((e) => ({ ...e, day: '15 December 2026' })),
      { id: '5', day: '16 December 2026', time: '08:05', title: 'Password of svc-sample changed', actor: 'Budi Santoso (sample)', status: 'info' },
      { id: '6', day: '16 December 2026', time: '10:20', title: 'Incident closed', actor: 'Rina Hartono (sample)', status: 'success' },
    ],
  },
};
export const Playground: Story = {};
