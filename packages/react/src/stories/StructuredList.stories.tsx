import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_PropertyList as PropertyList, preview_StructuredList as StructuredList, type PropertyListProps } from '../index';

// CMP-034 Structured list (Preview). All data is sample data.
type Playbook = { id: string; name: string; steps: string; owner: string };
const ROWS: Playbook[] = [
  { id: 'isolate', name: 'Isolate host (sample)', steps: '4', owner: 'SOC (sample)' },
  { id: 'reset', name: 'Reset credentials (sample)', steps: '6', owner: 'Identity team (sample)' },
  { id: 'notify', name: 'Notify data owner (sample)', steps: '2', owner: 'Privacy office (sample)' },
];
const COLUMNS = [
  { key: 'name' as const, header: 'Playbook' },
  { key: 'steps' as const, header: 'Steps' },
  { key: 'owner' as const, header: 'Owner' },
];

const meta = {
  title: 'Preview/Structured list',
  component: PropertyList,
  args: { items: [] },
} satisfies Meta<typeof PropertyList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState('isolate');
    return (
      <div style={{ display: 'grid', gap: 'var(--dt-spacing-09)', maxInlineSize: '48rem' }}>
        <PropertyList
          items={[
            { label: 'Host', value: 'host-sample-01' },
            { label: 'Asset ID', value: 'asset-7f3a-sample', code: true },
            { label: 'Operating system', value: 'Linux (sample)' },
            { label: 'Owner' },
          ]}
        />
        <StructuredList label="Playbooks" columns={COLUMNS} rows={ROWS} />
        <StructuredList label="Choose a playbook" columns={COLUMNS} rows={ROWS} selectable value={value} onChange={setValue} disabledIds={['notify']} />
      </div>
    );
  },
};

// Playgrounds: the property list and the structured list, with their props as controls (CON-003).
export const PropertyListPlayground: StoryObj<PropertyListProps> = {
  name: 'Property list playground',
  args: {
    items: [{ label: 'Host', value: 'host-sample-01' }, { label: 'Asset ID', value: 'asset-7f3a-sample', code: true }, { label: 'Owner' }],
  },
  argTypes: { items: { control: 'object' } },
  render: (args) => (
    <div style={{ maxInlineSize: '48rem' }}>
      <PropertyList {...args} />
    </div>
  ),
};
type ListArgs = { label: string; selectable: boolean; disabledIds: string[] };
export const StructuredListPlayground: StoryObj<ListArgs> = {
  name: 'Structured list playground',
  args: { label: 'Choose a playbook', selectable: true, disabledIds: ['notify'] },
  argTypes: { disabledIds: { control: 'object' } },
  render: function Render(args) {
    const [value, setValue] = useState('isolate');
    return (
      <div style={{ maxInlineSize: '48rem' }}>
        <StructuredList columns={COLUMNS} rows={ROWS} {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};
