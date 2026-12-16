import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { preview_InlineNotification as InlineNotification } from '../index';

// CMP-015 Notification
const meta = {
  title: 'Preview/Notification',
  component: InlineNotification,
  args: { kind: 'success', title: 'Host isolated', children: 'host-sample-01 is cut off from the network. Release it from the asset page.', onClose: fn() },
  argTypes: { kind: { control: 'inline-radio', options: ['error', 'warning', 'success', 'info'] } },
} satisfies Meta<typeof InlineNotification>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-05)', maxInlineSize: 'var(--dt-width-overlay-lg)' }}>
      <InlineNotification kind="error" title="Alerts could not be loaded" actionLabel="Try again" onAction={fn()}>
        The detection service did not respond. Your filters are kept.
      </InlineNotification>
      <InlineNotification kind="warning" title="Two agents have not reported for 24 hours" onClose={args.onClose} />
      <InlineNotification {...args} />
      <InlineNotification kind="info" title="New detection rules available" actionLabel="Review rules" onAction={fn()} onClose={args.onClose}>
        Three sample rules cover the techniques added this month.
      </InlineNotification>
    </div>
  ),
};

export const Playground: Story = { args: { actionLabel: 'View host', onAction: fn() } };
