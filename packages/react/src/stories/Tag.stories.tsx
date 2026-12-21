import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { preview_Tag as Tag } from '../index';

// CMP-018 Tag: categories and filter values only
const COLORS = ['gray', 'cool-gray', 'warm-gray', 'red', 'magenta', 'purple', 'blue', 'cyan', 'teal', 'green', 'gold'] as const;

const meta = {
  title: 'Preview/Tag',
  component: Tag,
  args: { children: 'Phishing', color: 'blue', size: 'md' },
  argTypes: { color: { control: 'select', options: COLORS }, size: { control: 'inline-radio', options: ['md', 'lg'] } },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dt-spacing-03)', flexWrap: 'wrap' }}>
      {COLORS.map((c) => (
        <Tag key={c} color={c}>{c}</Tag>
      ))}
      <Tag color="gray" onDismiss={fn()}>Malware</Tag>
      <Tag color="blue" size="lg">Large</Tag>
    </div>
  ),
};

// A gold tag marks a new or featured item. It is never a status (FND-002).
export const Highlight: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--dt-spacing-03)' }}>
      <span>Threat hunting workspace</span>
      <Tag color="gold">New</Tag>
    </div>
  ),
};

export const Playground: Story = {};
