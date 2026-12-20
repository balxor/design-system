import type { ConditionField, ConditionGroup, MapLocation, SankeyFlow, SankeyNode, ViewerFile } from '@balxor/react/labs';

// Sample data for the Detection rules pilot.

export interface Rule {
  id: string;
  name: string;
  state: 'active' | 'draft' | 'muted';
  owner?: string;
  alerts: number;
}

export const RULES: Rule[] = [
  { id: 'r1', name: 'Many failed sign-ins from one address', state: 'active', owner: 'Rina Hartono (sample)', alerts: 24 },
  { id: 'r2', name: 'Connection to a blocked country', state: 'active', owner: 'Budi Santoso (sample)', alerts: 8 },
  { id: 'r3', name: 'High CPU usage on a database server', state: 'muted', owner: 'Maya Putri (sample)', alerts: 0 },
  { id: 'r4', name: 'New administrator account', state: 'active', owner: 'Rina Hartono (sample)', alerts: 1 },
  { id: 'r5', name: 'Large upload outside working hours', state: 'draft', alerts: 0 },
];

export const FIELDS: ConditionField[] = [
  { id: 'severity', label: 'Severity', type: 'select', options: [{ value: 'critical', label: 'Critical' }, { value: 'high', label: 'High' }, { value: 'medium', label: 'Medium' }, { value: 'low', label: 'Low' }] },
  { id: 'host', label: 'Host name', type: 'text' },
  { id: 'cpu', label: 'CPU usage', type: 'number', unit: '%' },
  { id: 'failed', label: 'Failed sign-ins', type: 'number' },
];

export const CONDITIONS: ConditionGroup = {
  id: 'root',
  match: 'all',
  conditions: [
    { id: 'a', field: 'host', operator: 'starts-with', value: 'db-sample' },
    { id: 'b', field: 'cpu', operator: 'gt', value: 90 },
  ],
};

export const SOURCES: MapLocation[] = [
  { id: 'us', label: 'United States', latitude: 39, longitude: -98, value: 4210 },
  { id: 'br', label: 'Brazil', latitude: -10, longitude: -52, value: 1980 },
  { id: 'de', label: 'Germany', latitude: 51, longitude: 10, value: 1310 },
  { id: 'in', label: 'India', latitude: 22, longitude: 79, value: 2650 },
  { id: 'sg', label: 'Singapore', latitude: 1.35, longitude: 103.8, value: 890 },
  { id: 'jp', label: 'Japan', latitude: 36, longitude: 138, value: 610 },
];

export const ZONES: SankeyNode[] = [
  { id: 'office', label: 'Office' },
  { id: 'branch', label: 'Branches' },
  { id: 'vpn', label: 'VPN' },
  { id: 'fw', label: 'Firewall' },
  { id: 'dc', label: 'Data center' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'blocked', label: 'Blocked' },
];
export const FLOWS: SankeyFlow[] = [
  { from: 'office', to: 'fw', value: 420 },
  { from: 'branch', to: 'fw', value: 210 },
  { from: 'vpn', to: 'fw', value: 90 },
  { from: 'fw', to: 'dc', value: 480 },
  { from: 'fw', to: 'cloud', value: 205 },
  { from: 'fw', to: 'blocked', value: 35 },
];

export const FILES: ViewerFile[] = [
  {
    id: 'steps',
    name: 'response-steps-sample.txt',
    type: 'text',
    size: 412,
    detail: 'Added by Rina Hartono (sample), 18 December 2026',
    text: ['1. Check whether the host is in a maintenance window.', '2. Open the process list and note the top three processes.', '3. Tell the owner of the database.', '4. Create an incident when the usage stays above 90% for 30 minutes.'].join('\n'),
  },
  { id: 'baseline', name: 'cpu-baseline-sample.xlsx', type: 'other', src: 'data:application/octet-stream,sample', size: 48200, detail: 'Added by Maya Putri (sample), 12 December 2026' },
];
