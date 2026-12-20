import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Download, Eye, Pencil, Plus, RefreshCw, Trash2 } from '@balxor/icons';
import { preview_Toolbar as Toolbar, type ToolbarItem } from '../index';

// CMP-061 Toolbar (Labs)
const noop = () => {};
const ITEMS: ToolbarItem[] = [
  { id: 'new', label: 'New rule', icon: Plus, onSelect: noop },
  { id: 'edit', label: 'Edit', icon: Pencil, onSelect: noop },
  { id: 'export', label: 'Export', icon: Download, onSelect: noop, divider: true },
  { id: 'refresh', label: 'Refresh', icon: RefreshCw, onSelect: noop },
  { id: 'delete', label: 'Delete', icon: Trash2, onSelect: noop, disabled: true, divider: true },
];

const meta = {
  title: 'Preview/Toolbar',
  component: Toolbar,
  args: { label: 'Actions for the rules', items: ITEMS, size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, items: { control: false } },
} satisfies Meta<typeof Toolbar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Overflow: Story = { decorators: [(Story) => <div style={{ inlineSize: 320, maxInlineSize: '100%', minBlockSize: 240 }}><Story /></div>] };
export const OnAndOff: Story = {
  render: (args) => {
    const [muted, setMuted] = useState(true);
    return <Toolbar {...args} items={[{ id: 'muted', label: 'Show muted rules', icon: Eye, pressed: muted, onSelect: () => setMuted(!muted) }, ...ITEMS.slice(2, 4)]} />;
  },
};
export const IconsOnly: Story = { args: { items: ITEMS.map((i) => ({ ...i, iconOnly: true })) }, decorators: [(Story) => <div style={{ paddingBlockEnd: 40 }}><Story /></div>] };
export const Playground: Story = {};
