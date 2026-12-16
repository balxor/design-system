import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_NumberInput as NumberInput } from '../index';

// CMP-029 Number input (Preview)
const meta = {
  title: 'Preview/Number input',
  component: NumberInput,
  args: { label: 'Log retention (days)', defaultValue: 90, min: 1, max: 365, step: 1, helperText: '1 to 365 days', size: 'md', hideSteppers: false, disabled: false, readOnly: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof NumberInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)', maxInlineSize: 'var(--dt-width-overlay-sm)' }}>
      <NumberInput label="Log retention (days)" defaultValue={90} min={1} max={365} helperText="1 to 365 days" />
      <NumberInput label="Alert threshold (failed logins)" defaultValue={5} min={1} max={50} hideSteppers helperText="Raises an alert after this many failed logins in 10 minutes" />
      <NumberInput label="Port" defaultValue={70000} min={1} max={65535} invalidText="Enter a port from 1 to 65535" />
      <NumberInput label="Licensed sensors (view only)" defaultValue={214} readOnly helperText="Set by your plan" />
      <NumberInput label="Scan interval (hours, disabled)" defaultValue={24} disabled />
    </div>
  ),
};

export const Playground: Story = {};
