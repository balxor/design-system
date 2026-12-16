import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_AILabel as AILabel } from '../index';

// CMP-026 AI label
const meta = {
  title: 'Preview/AI label',
  component: AILabel,
  args: { size: 'sm', children: 'Written by AI from 12 alerts raised in the last 24 hours. Sources are listed under the summary. Check the findings before you act on them.' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md'] } },
  render: (args) => (
    <p>
      Incident summary <AILabel {...args} />
    </p>
  ),
} satisfies Meta<typeof AILabel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Playground: Story = { args: { size: 'md' } };
