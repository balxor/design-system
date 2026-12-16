import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { preview_ContentSwitcher as ContentSwitcher } from '../index';

// CMP-011 Content switcher
const OPTIONS = [
  { value: 'suggest', label: 'Last 24 hours' },
  { value: 'ask', label: 'Last 7 days' },
  { value: 'act', label: 'Last 30 days' },
];

const meta = {
  title: 'Preview/Content switcher',
  component: ContentSwitcher,
  args: { label: 'Time range', options: OPTIONS, value: 'ask', size: 'md', onChange: () => {} },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, value: { control: 'inline-radio', options: OPTIONS.map((o) => o.value) } },
} satisfies Meta<typeof ContentSwitcher<string>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <ContentSwitcher {...args} value={value} onChange={setValue} />;
  },
};

export const Playground: Story = {};
