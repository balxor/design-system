import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_SeverityIndicator as SeverityIndicator, preview_StatusIndicator as StatusIndicator } from '../index';

// CMP-027 Status indicator
const meta = {
  title: 'Preview/Status indicator',
  component: StatusIndicator,
  args: { kind: 'error', children: 'Sensor offline' },
  argTypes: { kind: { control: 'inline-radio', options: ['error', 'warning', 'success', 'info', 'neutral'] } },
} satisfies Meta<typeof StatusIndicator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-04)' }}>
      <StatusIndicator kind="error">Sensor offline</StatusIndicator>
      <StatusIndicator kind="warning">Update pending</StatusIndicator>
      <StatusIndicator kind="success">Contained</StatusIndicator>
      <StatusIndicator kind="info">Under investigation</StatusIndicator>
      <StatusIndicator kind="neutral">New</StatusIndicator>
    </div>
  ),
};

export const Severity: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-04)' }}>
      <SeverityIndicator level="critical" />
      <SeverityIndicator level="high" />
      <SeverityIndicator level="medium" />
      <SeverityIndicator level="low" />
    </div>
  ),
};

export const Playground: Story = {};
