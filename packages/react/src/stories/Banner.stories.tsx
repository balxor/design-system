import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Link as Link, preview_Banner as Banner } from '../index';

// CMP-015 Banner variant (Preview). All data is sample data.
const meta = {
  title: 'Preview/Banner',
  component: Banner,
  args: { kind: 'info', title: 'Scheduled maintenance.', children: 'Detection rules update on Saturday 19 December, 22:00 to 23:00. Alerts are delayed by up to 10 minutes.' },
  argTypes: { kind: { control: 'inline-radio', options: ['info', 'warning', 'error'] }, children: { control: 'text' } },
} satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-05)' }}>
      <Banner kind="info" title="Scheduled maintenance." action={<Link href="#status">View status page</Link>} onClose={() => {}}>
        Detection rules update on Saturday 19 December, 22:00 to 23:00.
      </Banner>
      <Banner kind="warning" title="Alerts are delayed." action={<Link href="#status">View status page</Link>}>
        The cloud audit log connector (sample) is slow; new alerts may take up to 15 minutes.
      </Banner>
      <Banner kind="error" title="Alert ingestion is down." action={<Link href="#status">View status page</Link>}>
        No new alerts since 14:05. Check sensors directly until this is fixed.
      </Banner>
    </div>
  ),
};

export const Playground: Story = {};
