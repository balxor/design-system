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

export const Playground: Story = {};
