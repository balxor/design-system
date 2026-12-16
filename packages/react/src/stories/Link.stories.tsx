import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Link as Link } from '../index';

// CMP-003 Link
const meta = {
  title: 'Preview/Link',
  component: Link,
  args: { href: '#all', children: 'View all alerts', inline: false },
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-05)' }}>
      <Link href="#all">View all alerts</Link>
      <p>
        Read the <Link inline href="#guide">containment runbook</Link> before you isolate a host.
      </p>
    </div>
  ),
};

export const Playground: Story = {};
