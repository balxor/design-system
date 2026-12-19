import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Database, Globe, Layers, Server } from '@balxor/icons';
import { preview_Dropdown as Dropdown, type DropdownProps } from '../index';

// CMP-005 Select and dropdown: dropdown variant (Preview). All data is sample data.
const TYPES = [
  { id: 'service', label: 'Service', description: 'Receives requests from users or services', icon: Server },
  { id: 'database', label: 'Database', description: 'Stores records', icon: Database },
  { id: 'queue', label: 'Queue', description: 'Passes messages between services', icon: Layers },
  { id: 'external', label: 'External service', description: 'Run by another company', icon: Globe },
  { id: 'batch', label: 'Batch job', description: 'Needs the batch agent', disabled: true },
];

function Field(args: Omit<DropdownProps, 'value' | 'onChange'> & { initial?: string | null }) {
  const { initial = null, ...rest } = args;
  const [value, setValue] = useState<string | null>(initial);
  return <Dropdown {...rest} value={value} onChange={setValue} />;
}

const meta = {
  title: 'Preview/Dropdown',
  component: Field,
  args: { label: 'Type', items: TYPES, initial: 'service', helperText: 'Sets the icon in the service map', size: 'md', disabled: false, invalid: false, invalidText: 'Choose a type.' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, items: { control: false } },
  decorators: [(Story) => <div style={{ maxInlineSize: 'var(--dt-width-overlay-sm)' }}>{Story()}</div>],
} satisfies Meta<typeof Field>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)' }}>
      <Field {...args} />
      <Field {...args} label="Second type" initial={null} helperText={undefined} invalid />
      <Field {...args} label="Parent type" helperText={undefined} disabled />
    </div>
  ),
};

export const Open: Story = {
  decorators: [(Story) => <div style={{ minBlockSize: '26rem' }}>{Story()}</div>],
  play: async ({ canvasElement, userEvent }) => {
    const field = canvasElement.querySelector<HTMLElement>('[role="combobox"]');
    if (field) await userEvent.click(field);
  },
};

export const Playground: Story = {};
