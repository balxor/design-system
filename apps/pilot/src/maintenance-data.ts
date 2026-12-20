import type { ScheduleTask, TimelineEvent } from '@balxor/react';
import type { CalendarCategory, CalendarEvent, TreemapGroup } from '@balxor/react/labs';

// Sample data for the Maintenance schedule pilot. Nothing here describes a real system.
export const TODAY = '2026-12-15';

export const TASKS: ScheduleTask[] = [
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

export const HISTORY: TimelineEvent[] = [
  { id: 'h1', day: '15 December 2026', time: '08:30', dateTime: '2026-12-15T08:30+07:00', title: 'Copy of the archive stopped', actor: 'Backup job (sample)', status: 'error', description: 'The target volume ran out of space at 80 percent.', details: 'Volume logs-sample-02: 2.0 TB of 2.0 TB used.' },
  { id: 'h2', day: '15 December 2026', time: '09:05', dateTime: '2026-12-15T09:05+07:00', title: 'Volume extended to 3 TB', actor: 'Rina Hartono (sample)' },
  { id: 'h3', day: '11 December 2026', time: '22:40', dateTime: '2026-12-11T22:40+07:00', title: 'fw-sample-02 upgraded', actor: 'Budi Santoso (sample)', status: 'success', description: 'Traffic ran through fw-sample-01 for 35 minutes.' },
];

export const CATEGORIES: CalendarCategory[] = [
  { id: 'change', label: 'Change' },
  { id: 'oncall', label: 'On call' },
  { id: 'freeze', label: 'Change freeze' },
];

export const EVENTS: CalendarEvent[] = [
  ...TASKS.filter((t) => t.start).map((t) => ({ id: t.id, title: t.name, start: t.start!, end: t.end, category: 'change' })),
  { id: 'oncall1', title: 'Rina Hartono', start: '2026-12-07', end: '2026-12-13', category: 'oncall' },
  { id: 'oncall2', title: 'Budi Santoso', start: '2026-12-14', end: '2026-12-20', category: 'oncall' },
  { id: 'test', title: 'Failover test', start: '2026-12-17T22:00', end: '2026-12-17T22:30', category: 'change' },
  { id: 'freeze', title: 'Change freeze', start: '2026-12-31', end: '2027-01-03', category: 'freeze' },
];

export const NOTES: Record<string, string> = { fw3: 'Keep fw-sample-02 active until the failover test is done.' };

export const DOWNTIME: TreemapGroup[] = [
  { id: 'logs', label: 'Log platform', items: [{ id: 'collect', label: 'Collectors', value: 120 }, { id: 'search', label: 'Search', value: 90 }, { id: 'archive', label: 'Archive', value: 50 }] },
  { id: 'network', label: 'Network', items: [{ id: 'vpn', label: 'VPN', value: 75 }, { id: 'internet', label: 'Internet access', value: 60 }, { id: 'wifi', label: 'Guest Wi-Fi', value: 15 }] },
  { id: 'gateway', label: 'Gateways', items: [{ id: 'api', label: 'API gateway', value: 40 }, { id: 'mail', label: 'Mail gateway', value: 20 }] },
];
