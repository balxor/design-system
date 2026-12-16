import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Checkbox as Checkbox, preview_CheckboxGroup as CheckboxGroup } from '../index';

// CMP-006 Checkbox (Preview)
const meta = {
  title: 'Preview/Checkbox',
  component: Checkbox,
  args: { label: 'Notify the asset owner', helperText: '', invalid: false, invalidText: 'Select at least one option', indeterminate: false, disabled: false, readOnly: false, defaultChecked: true },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)', maxInlineSize: 'var(--dt-width-overlay-sm)' }}>
      <CheckboxGroup legend="Alert status" helperText="Shows alerts in any of the selected statuses">
        <Checkbox label="New" defaultChecked />
        <Checkbox label="Investigating" />
        <Checkbox label="Contained" defaultChecked />
        <Checkbox label="Closed" disabled />
      </CheckboxGroup>
      <Checkbox label="All sensors" indeterminate />
      <CheckboxGroup legend="Escalation channels" invalid invalidText="Select at least one channel">
        <Checkbox label="Email" invalid />
        <Checkbox label="On-call pager" invalid />
      </CheckboxGroup>
      <CheckboxGroup legend="Access (view only)">
        <Checkbox label="Can isolate hosts" readOnly defaultChecked />
        <Checkbox label="Can delete evidence" readOnly />
      </CheckboxGroup>
    </div>
  ),
};

export const Playground: Story = {};
