import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_TextInput as TextInput } from '../index';

// CMP-004 Text input
const meta = {
  title: 'Preview/Text input',
  component: TextInput,
  args: { label: 'Incident name', helperText: 'Shown to everyone assigned to the incident', placeholder: 'Phishing campaign (sample)', size: 'md', invalid: false, invalidText: 'Enter an incident name', disabled: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof TextInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)', maxInlineSize: 'var(--dt-width-overlay-sm)' }}>
      <TextInput {...args} />
      <TextInput {...args} label="Affected host" invalid helperText={undefined} invalidText="Enter a host name, such as host-sample-01" />
      <TextInput {...args} label="Ticket ID" disabled helperText={undefined} />
    </div>
  ),
};

/** The button shows and hides the value. */
export const Password: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)', maxInlineSize: 'var(--dt-width-overlay-sm)' }}>
      <TextInput {...args} type="password" label="Password" placeholder={undefined} helperText="At least 12 characters" autoComplete="new-password" defaultValue="sample-value" />
      <TextInput {...args} type="password" label="API key" placeholder={undefined} helperText={undefined} autoComplete="off" defaultValue="sample-key" invalid invalidText="This key has expired. Create a new key." />
      <TextInput {...args} type="password" label="Sensor passphrase" placeholder={undefined} helperText={undefined} autoComplete="off" defaultValue="sample" disabled />
    </div>
  ),
};

export const Playground: Story = {};
