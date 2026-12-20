import type { Meta, StoryObj } from '@storybook/react-vite';
import { Download } from '@balxor/icons';
import { preview_SplitButton as SplitButton } from '../index';

// CMP-068 Split button
const noop = () => {};
const meta = {
  title: 'Preview/Split button',
  component: SplitButton,
  args: {
    label: 'Save rule',
    onClick: noop,
    items: [{ label: 'Save and turn on', onSelect: noop }, { label: 'Save as a copy', onSelect: noop }, { label: 'Save as a template', onSelect: noop, disabled: true }],
    kind: 'primary',
    size: 'md',
    align: 'start',
  },
  argTypes: {
    kind: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    align: { control: 'inline-radio', options: ['start', 'end'] },
    items: { control: false },
    icon: { control: false },
  },
  decorators: [(Story) => <div style={{ minBlockSize: 220 }}><Story /></div>],
} satisfies Meta<typeof SplitButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Kinds: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
      <SplitButton {...args} />
      <SplitButton {...args} kind="secondary" label="Assign to me" />
      <SplitButton {...args} kind="tertiary" label="Export" icon={Download} />
    </div>
  ),
};
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
      <SplitButton {...args} size="sm" />
      <SplitButton {...args} size="md" />
      <SplitButton {...args} size="lg" />
    </div>
  ),
};
export const DisabledAndLoading: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
      <SplitButton {...args} disabled />
      <SplitButton {...args} kind="tertiary" disabled />
      <SplitButton {...args} loading loadingText="Saving" />
    </div>
  ),
};
export const Playground: Story = {};
