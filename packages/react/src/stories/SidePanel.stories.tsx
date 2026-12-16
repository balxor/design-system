import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Button as Button, preview_SeverityIndicator as SeverityIndicator, preview_SidePanel as SidePanel, preview_Tabs as Tabs } from '../index';

// CMP-021 Side panel (Preview). All data is sample data.
function AlertDetails() {
  return (
    <Tabs
      label="Alert details"
      tabs={[
        {
          id: 'details',
          label: 'Details',
          content: (
            <dl className="dt--side-panel__list">
              <dt>Severity</dt>
              <dd><SeverityIndicator level="critical" /></dd>
              <dt>Host</dt>
              <dd>host-sample-01</dd>
              <dt>Detected</dt>
              <dd>15 Dec, 09:12</dd>
              <dt>Rule</dt>
              <dd>Credential dumping (sample rule A)</dd>
            </dl>
          ),
        },
        { id: 'timeline', label: 'Timeline', content: <p>09:12 Alert raised. 09:14 Assigned to the SOC analyst on duty (sample).</p> },
      ]}
    />
  );
}

const meta = {
  title: 'Preview/Side panel',
  component: SidePanel,
  parameters: { layout: 'fullscreen' },
  args: { open: true, onClose: () => {}, title: 'Credential dumping', subtitle: 'host-sample-01, detected 15 Dec, 09:12', size: 'md', variant: 'overlay', children: null },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, variant: { control: 'inline-radio', options: ['overlay', 'push'] }, children: { control: false } },
  render: (args) => (
    <div style={{ minBlockSize: '32rem' }}>
      <SidePanel {...args} actions={<><Button kind="secondary" size="lg">Close alert</Button><Button size="lg">Create incident</Button></>}>
        <AlertDetails />
      </SidePanel>
    </div>
  ),
} satisfies Meta<typeof SidePanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Playground: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 'var(--dt-spacing-05)' }}>
        <Button onClick={() => setOpen(true)}>Open alert</Button>
        <SidePanel {...args} open={open} onClose={() => setOpen(false)}>
          <AlertDetails />
        </SidePanel>
      </div>
    );
  },
};
