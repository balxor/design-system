import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Button as Button, preview_PropertyList as PropertyList } from '../index';
import { preview_BottomDrawer as BottomDrawer, type BottomDrawerProps } from '../index';

// CMP-055 Bottom drawer (Preview candidate). All data is sample data.
function Area(args: BottomDrawerProps) {
  const [open, setOpen] = useState(args.open);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minBlockSize: '100vh' }}>
      <div style={{ flex: 1, padding: 'var(--dt-spacing-05)' }}>
        <h1>Maintenance schedule</h1>
        <p>The work area stays usable while the drawer is open.</p>
        <Button onClick={() => setOpen(true)}>Show task details</Button>
      </div>
      <BottomDrawer {...args} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

const meta = {
  title: 'Preview/Bottom drawer',
  component: BottomDrawer,
  parameters: { layout: 'fullscreen' },
  args: {
    open: true,
    onClose: () => {},
    title: 'Upgrade fw-sample-01',
    summary: '40% done',
    size: 'md',
    children: (
      <PropertyList
        items={[
          { label: 'Dates', value: '14 to 17 December 2026' },
          { label: 'Owner', value: 'Budi Santoso (sample)' },
          { label: 'Window', value: '22:00 to 23:00' },
        ]}
      />
    ),
  },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, children: { control: false }, actions: { control: false } },
  render: (args) => <Area key={`${args.open}-${args.defaultCollapsed}`} {...args} />,
} satisfies Meta<typeof BottomDrawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { actions: <Button kind="ghost">Edit task</Button> } };
export const Collapsed: Story = { args: { defaultCollapsed: true } };
export const Playground: Story = { args: { open: false } };
