import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Loading as Loading } from '../index';
import { preview_PropertyList as PropertyList } from '../index';

// CMP-016 Loading: the variant for a region or a page (Preview). All data is sample data.
const meta = {
  title: 'Preview/Loading region',
  component: Loading,
  args: { description: 'Loading incidents', size: 'lg' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'lg'] }, cover: { control: 'inline-radio', options: [undefined, 'region', 'page'] } },
} satisfies Meta<typeof Loading>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)', gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))' }}>
      <Loading description="Loading incidents" />
      <Loading size="sm" description="Loading comments" />
    </div>
  ),
};

/** The content stays in place, so the page does not move while new data arrives. */
export const OverRegion: Story = {
  render: () => (
    <div style={{ position: 'relative', maxInlineSize: 'var(--dt-width-overlay-md)' }} aria-busy="true">
      <PropertyList
        items={[
          { label: 'Host', value: 'host-sample-01' },
          { label: 'Address', value: '10.0.0.11' },
          { label: 'Owner', value: 'Rina Hartono (sample)' },
          { label: 'Last scan', value: '18 December 2026, 22:00' },
        ]}
      />
      <Loading cover="region" size="sm" description="Scanning host-sample-01" />
    </div>
  ),
};

export const Playground: Story = {};
