import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, within } from 'storybook/test';
import { preview_EditInPlace as EditInPlace, type EditInPlaceProps } from '../index';

// CMP-069 Edit in place. All data is sample data.
const required = (value: string) => (value ? undefined : 'Enter a title');
function Demo(args: EditInPlaceProps) {
  const [value, setValue] = useState(args.value);
  return <EditInPlace {...args} value={value} onSave={setValue} />;
}
const meta = {
  title: 'Preview/Edit in place',
  component: EditInPlace,
  args: { label: 'Incident title', value: 'Unusual sign-in on host-sample-01', onSave: () => {}, validate: required, showLabel: true, size: 'md', text: 'body' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    text: { control: 'inline-radio', options: ['body', 'heading'] },
    validate: { control: false },
  },
  render: (args) => <Demo {...args} />,
} satisfies Meta<typeof EditInPlace>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Editing: Story = {
  play: async ({ canvasElement }) => canvasElement.querySelector('button')?.click(),
};
export const Heading: Story = {
  args: { text: 'heading', size: 'lg', showLabel: false },
  render: (args) => (
    <h2 style={{ margin: 0 }}>
      <Demo {...args} />
    </h2>
  ),
};
export const SeveralLines: Story = { args: { label: 'Note', multiline: true, validate: undefined, value: 'The user confirmed the sign-in.\nCheck the device again on 18 December.' } };
export const EmptyAndReadOnly: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 24 }}>
      <Demo {...args} label="Owner note" value="" emptyText="Add a note" validate={undefined} />
      <Demo {...args} label="Source" value="Endpoint agent" readOnly />
    </div>
  ),
};
export const SaveFails: Story = {
  render: (args) => <EditInPlace {...args} onSave={() => Promise.reject(new Error('offline'))} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button'));
    await userEvent.clear(canvas.getByRole('textbox'));
    await userEvent.type(canvas.getByRole('textbox'), 'Sign-in from a new place{Enter}');
    await canvas.findByRole('alert');
  },
};
export const Playground: Story = {};
