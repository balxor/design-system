import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Button as Button, preview_Modal as Modal } from '../index';

// CMP-020 Modal (Preview). All data is sample data.
const meta = {
  title: 'Preview/Modal',
  component: Modal,
  parameters: { layout: 'fullscreen' },
  args: { open: true, onClose: () => {}, kind: 'danger', size: 'sm', label: 'host-sample-01', title: 'Contain this host?', primaryText: 'Contain host', loading: false, children: 'The host loses all network access except to the endpoint agent until an analyst releases it. Users on the host cannot work during that time.' },
  argTypes: { kind: { control: 'inline-radio', options: ['passive', 'transactional', 'danger'] }, size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg'] }, children: { control: 'text' } },
  render: (args) => <div style={{ minBlockSize: '30rem' }}><Modal {...args} /></div>,
} satisfies Meta<typeof Modal>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Transactional: Story = {
  args: { kind: 'transactional', label: 'Incident INC-0042 (sample)', title: 'Assign incident', primaryText: 'Assign', children: 'The SOC analyst on duty (sample) is notified and becomes the owner.' },
};

export const Playground: Story = {
  args: { open: false },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 'var(--dt-spacing-05)' }}>
        <Button kind="danger" onClick={() => setOpen(true)}>Contain host</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)} onPrimary={() => setOpen(false)} />
      </div>
    );
  },
};
