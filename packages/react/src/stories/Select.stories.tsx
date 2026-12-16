import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Select as Select } from '../index';

// CMP-005 Select and dropdown, native select variant
const meta = {
  title: 'Preview/Select',
  component: Select,
  args: { label: 'View', size: 'md', inline: false, hideLabel: false, disabled: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  render: (args) => (
    <div style={{ maxInlineSize: 'var(--dt-width-overlay-sm)' }}>
      <Select {...args}>
        <option>SOC analyst (role default)</option>
        <option>Assigned to me</option>
        <option>Critical and high, last 24 hours</option>
      </Select>
    </div>
  ),
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Playground: Story = {};

export const Inline: Story = { args: { inline: true } };
