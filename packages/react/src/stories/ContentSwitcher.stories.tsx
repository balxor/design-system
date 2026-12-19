import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { LayoutGrid, List } from '@balxor/icons';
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

/** Every segment shows an icon. The label appears on hover and focus. */
export const Icons: Story = {
  render: () => {
    const [value, setValue] = useState('list');
    return (
      <ContentSwitcher
        iconOnly
        label="Layout"
        options={[
          { value: 'list', label: 'List', icon: List },
          { value: 'grid', label: 'Grid', icon: LayoutGrid },
        ]}
        value={value}
        onChange={setValue}
      />
    );
  },
};

export const Playground: Story = {};
