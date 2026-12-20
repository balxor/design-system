import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_GeoMap as GeoMap, type MapLocation } from '../index';

// CMP-062 Geographic map (Labs). All data is sample data.
const SOURCES: MapLocation[] = [
  { id: 'us', label: 'United States', latitude: 39, longitude: -98, value: 4210 },
  { id: 'br', label: 'Brazil', latitude: -10, longitude: -52, value: 1980 },
  { id: 'de', label: 'Germany', latitude: 51, longitude: 10, value: 1310 },
  { id: 'za', label: 'South Africa', latitude: -29, longitude: 24, value: 420 },
  { id: 'in', label: 'India', latitude: 22, longitude: 79, value: 2650 },
  { id: 'sg', label: 'Singapore', latitude: 1.35, longitude: 103.8, value: 890 },
  { id: 'jp', label: 'Japan', latitude: 36, longitude: 138, value: 610 },
  { id: 'au', label: 'Australia', latitude: -25, longitude: 134, value: 240 },
];
const SITES: MapLocation[] = [
  { id: 'jkt', label: 'Jakarta', latitude: -6.2, longitude: 106.8, status: 'success' },
  { id: 'sby', label: 'Surabaya', latitude: -7.25, longitude: 112.75, status: 'warning' },
  { id: 'mdn', label: 'Medan', latitude: 3.6, longitude: 98.7, status: 'success' },
  { id: 'mks', label: 'Makassar', latitude: -5.15, longitude: 119.4, status: 'error' },
  { id: 'bpn', label: 'Balikpapan', latitude: -1.25, longitude: 116.85, status: 'success' },
  { id: 'dps', label: 'Denpasar', latitude: -8.65, longitude: 115.2, status: 'success' },
  { id: 'jpr', label: 'Jayapura', latitude: -2.55, longitude: 140.7, status: 'warning' },
  { id: 'sgp', label: 'Singapore', latitude: 1.35, longitude: 103.8, status: 'success' },
];

const meta = {
  title: 'Preview/Geographic map',
  component: GeoMap,
  args: {
    title: 'Blocked connections by country, last 24 hours (sample)',
    summary: 'The United States is the source of most blocked connections, followed by India and Brazil.',
    valueTitle: 'Blocked connections',
    locations: SOURCES,
    area: 'world',
  },
  argTypes: { area: { control: 'inline-radio', options: ['world', 'southeast-asia'] }, locations: { control: 'object' } },
} satisfies Meta<typeof GeoMap>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SiteStatus: Story = {
  args: {
    title: 'Status of the sites (sample)',
    summary: 'Makassar is down. Surabaya and Jayapura are degraded.',
    locations: SITES,
    area: 'southeast-asia',
    showLabels: true,
  },
};
export const OutsideTheMap: Story = { args: { ...SiteStatus.args, locations: [...SITES, { id: 'syd', label: 'Sydney', latitude: -33.9, longitude: 151.2, status: 'success' }] } };
export const Loading: Story = { args: { loading: true } };
export const Playground: Story = {};
