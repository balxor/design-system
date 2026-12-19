import { useState } from 'react';
import { fireEvent } from 'storybook/test';
import { preview_MenuButton as MenuButton, preview_OverflowMenu as OverflowMenu, type MenuItem } from '../index';
import type { Meta, StoryObj } from '@storybook/react-vite';

// CMP-023 Menu (Preview). All data is sample data.
const ITEMS: MenuItem[] = [
  { label: 'Assign to me' },
  { label: 'Create incident' },
  { label: 'Open in new tab', disabled: true },
  { label: 'Contain host', shortcut: 'Ctrl+H' },
  { label: 'Close as false positive', danger: true, divider: true },
];

const meta = {
  title: 'Preview/Menu',
  component: OverflowMenu,
  args: { label: 'Actions for host-sample-01', items: ITEMS, size: 'md', align: 'start' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, items: { control: false } },
} satisfies Meta<typeof OverflowMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dt-spacing-07)', alignItems: 'flex-start', minBlockSize: '18rem' }}>
      <OverflowMenu label="Actions for host-sample-01" items={ITEMS} align="start" />
      <MenuButton label="Bulk actions" items={ITEMS} />
    </div>
  ),
};

const SEVERITIES = ['Critical', 'High', 'Medium', 'Low'];
/** The menu is open in the story, so its submenu and check marks show in the visual tests. */
export const Submenu: Story = {
  render: () => (
    <div style={{ minBlockSize: '22rem' }}>
      <MenuButton
        label="Alert actions"
        items={[
          { label: 'Assign to me' },
          { label: 'Change severity', items: SEVERITIES.map((label) => ({ label, checked: label === 'High', radio: true })) },
          { label: 'Export', items: [{ label: 'CSV' }, { label: 'JSON' }] },
          { label: 'Close as false positive', danger: true, divider: true },
        ]}
      />
    </div>
  ),
  play: async ({ canvas }) => {
    await fireEvent.click(canvas.getByRole('button', { name: 'Alert actions' }));
    await fireEvent.click(canvas.getByRole('menuitem', { name: 'Change severity' }));
  },
};

export const CheckMarks: Story = {
  render: function Render() {
    const [on, setOn] = useState({ acknowledged: true, resolved: false });
    const [sort, setSort] = useState('Newest first');
    return (
      <div style={{ minBlockSize: '20rem' }}>
        <MenuButton
          label="View options"
          items={[
            { label: 'Show acknowledged alerts', checked: on.acknowledged, onSelect: () => setOn((v) => ({ ...v, acknowledged: !v.acknowledged })) },
            { label: 'Show resolved alerts', checked: on.resolved, onSelect: () => setOn((v) => ({ ...v, resolved: !v.resolved })) },
            ...['Newest first', 'Highest risk first'].map((label, i) => ({ label, checked: sort === label, radio: true, divider: i === 0, onSelect: () => setSort(label) })),
          ]}
        />
      </div>
    );
  },
  play: async ({ canvas }) => {
    await fireEvent.click(canvas.getByRole('button', { name: 'View options' }));
  },
};

export const Playground: Story = {};
