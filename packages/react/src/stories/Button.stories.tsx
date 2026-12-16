import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Plus, Download } from '@dtrust/icons';
import { preview_Button as Button } from '../index';

// CMP-002 Button
const meta = {
  title: 'Preview/Button',
  component: Button,
  args: { children: 'Create incident', kind: 'primary', size: 'md', onClick: fn() },
  argTypes: {
    kind: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 'var(--dt-spacing-05)', flexWrap: 'wrap', alignItems: 'center' }}>
      <Button {...args} icon={Plus} />
      <Button {...args} kind="secondary" icon={Download}>Export alerts</Button>
      <Button {...args} kind="tertiary">Assign analyst</Button>
      <Button {...args} kind="ghost">Cancel</Button>
      <Button {...args} kind="danger">Isolate host</Button>
      <Button {...args} kind="ghost" icon={Download} hideLabel>Export alerts</Button>
      <Button {...args} loading loadingText="Saving">Save</Button>
    </div>
  ),
};

export const Playground: Story = { args: { hideLabel: false, loading: false, disabled: false } };
