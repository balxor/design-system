import { useState } from 'react';
import { preview_Pagination as Pagination } from '../index';
import type { Meta, StoryObj } from '@storybook/react-vite';

// CMP-013 Pagination (Preview).
const meta = {
  title: 'Preview/Pagination',
  component: Pagination,
  args: { totalItems: 240, page: 2, pageSize: 25, pageSizes: [10, 25, 50, 100], size: 'md', itemName: 'alerts', onChange: () => {} },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  render: (args) => {
    const [state, setState] = useState({ page: args.page, size: args.pageSize });
    return <Pagination {...args} page={state.page} pageSize={state.size} onChange={(page, size) => setState({ page, size })} />;
  },
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const FixedPageSize: Story = { args: { pageSizes: undefined, page: 1 } };
export const Playground: Story = {};
