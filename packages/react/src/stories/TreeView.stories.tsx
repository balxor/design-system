import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_TreeView as TreeView, type TreeNode } from '../index';

// CMP-035 Tree view (Preview). All data is sample data.
const NODES: TreeNode[] = [
  {
    id: 'dc',
    label: 'Data center (sample)',
    meta: '212',
    children: [
      { id: 'r4', label: 'Rack 4', meta: '3', children: [{ id: 'h1', label: 'host-sample-01' }, { id: 'h4', label: 'host-sample-04' }, { id: 'h7', label: 'host-sample-07' }] },
      { id: 'r5', label: 'Rack 5', loading: true },
    ],
  },
  { id: 'office', label: 'Head office (sample)', meta: '2', children: [{ id: 'h9', label: 'host-sample-09' }, { id: 'h12', label: 'host-sample-12' }] },
  { id: 'cloud', label: 'Cloud (sample)', disabled: true },
];

const meta = {
  title: 'Preview/Tree view',
  component: TreeView,
  args: { label: 'Monitored assets', nodes: NODES, defaultExpanded: ['dc', 'r4', 'r5'] },
  argTypes: { nodes: { control: false } },
  render: (args) => {
    const [selected, setSelected] = useState('h1');
    return (
      <div style={{ maxInlineSize: '20rem' }}>
        <TreeView {...args} selectedId={selected} onSelect={(n) => setSelected(n.id)} />
      </div>
    );
  },
} satisfies Meta<typeof TreeView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Playground: Story = {};
