import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { preview_Search as Search } from '../index';

// CMP-009 Search
const meta = {
  title: 'Preview/Search',
  component: Search,
  args: { label: 'Search alerts', placeholder: 'Search by alert, host or rule', size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof Search>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    return (
      <div style={{ maxInlineSize: 'var(--dt-width-overlay-sm)' }}>
        <Search {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const Playground: Story = { args: { value: 'host-sample' } };
