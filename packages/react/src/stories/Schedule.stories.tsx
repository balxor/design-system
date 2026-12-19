import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Schedule as Schedule, type ScheduleTask } from '../index';

// CMP-057 Gantt schedule (Preview candidate). All data is sample data.
const TASKS: ScheduleTask[] = [
  { id: 'fw', name: 'Firewall upgrade' },
  { id: 'fw1', parentId: 'fw', name: 'Export the rule set', start: '2026-12-07', end: '2026-12-08', progress: 100, status: 'done' },
  { id: 'fw2', parentId: 'fw', name: 'Upgrade fw-sample-02', start: '2026-12-09', end: '2026-12-11', progress: 100, status: 'done', dependsOn: ['fw1'] },
  { id: 'fw3', parentId: 'fw', name: 'Upgrade fw-sample-01', start: '2026-12-14', end: '2026-12-17', progress: 40, status: 'on-track', dependsOn: ['fw2'] },
  { id: 'fw4', parentId: 'fw', name: 'Traffic moved back', start: '2026-12-18', milestone: true, dependsOn: ['fw3'] },
  { id: 'db', name: 'Log database move' },
  { id: 'db1', parentId: 'db', name: 'Copy the archive', start: '2026-12-08', end: '2026-12-13', progress: 80, status: 'late' },
  { id: 'db2', parentId: 'db', name: 'Compare record counts', start: '2026-12-14', end: '2026-12-18', progress: 0, status: 'at-risk', dependsOn: ['db1'] },
  { id: 'db3', parentId: 'db', name: 'Switch the collectors', start: '2026-12-21', end: '2026-12-23', progress: 0, status: 'on-track', dependsOn: ['db2'] },
  { id: 'cert', name: 'Renew gateway certificates', start: '2026-12-28', end: '2026-12-30', progress: 0, status: 'on-track' },
];
const YEAR: ScheduleTask[] = [
  { id: 'a', name: 'Network segmentation', start: '2026-09-01', end: '2026-11-30', progress: 100, status: 'done' },
  { id: 'b', name: 'Sensor rollout', start: '2026-11-15', end: '2027-03-15', progress: 30, status: 'on-track', dependsOn: ['a'] },
  { id: 'c', name: 'Recovery test', start: '2027-04-10', milestone: true, dependsOn: ['b'] },
  { id: 'd', name: 'Log retention change', start: '2027-02-01', end: '2027-05-31', progress: 0 },
];

const meta = {
  title: 'Preview/Gantt schedule',
  component: Schedule,
  args: { label: 'Maintenance schedule, December 2026', tasks: TASKS, scale: 'week', today: '2026-12-15', selectedId: 'fw3' },
  argTypes: { scale: { control: 'inline-radio', options: ['day', 'week', 'month'] }, tasks: { control: 'object' } },
  render: (args) => {
    const [selected, setSelected] = useState(args.selectedId);
    return <Schedule {...args} selectedId={selected} onSelect={(t) => setSelected(t.id)} />;
  },
} satisfies Meta<typeof Schedule>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Days: Story = { args: { scale: 'day' } };
export const Months: Story = { args: { label: 'Security program 2026 to 2027 (sample)', tasks: YEAR, scale: 'month', selectedId: null } };
export const Playground: Story = {};
