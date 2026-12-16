import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_RadioButtonGroup as RadioButtonGroup } from '../index';

// CMP-007 Radio button (Preview)
const options = [
  { value: 'monitor', label: 'Monitor only' },
  { value: 'block', label: 'Block' },
  { value: 'isolate', label: 'Block and isolate' },
];
const meta = {
  title: 'Preview/Radio button',
  component: RadioButtonGroup,
  args: { legend: 'Response mode', options, defaultValue: 'block', orientation: 'vertical', helperText: '', invalid: false, invalidText: 'Choose a response mode', disabled: false, readOnly: false },
  argTypes: { orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] } },
} satisfies Meta<typeof RadioButtonGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)', maxInlineSize: 'var(--dt-width-overlay-sm)' }}>
      <RadioButtonGroup legend="Response mode" options={options} defaultValue="block" helperText="Applies to new detections" />
      <RadioButtonGroup legend="Report format" orientation="horizontal" options={[{ value: 'pdf', label: 'PDF' }, { value: 'csv', label: 'CSV' }, { value: 'stix', label: 'STIX', disabled: true }]} defaultValue="pdf" />
      <RadioButtonGroup legend="Escalation" options={[{ value: 'auto', label: 'Escalate automatically' }, { value: 'manual', label: 'Escalate manually' }]} invalid invalidText="Choose how alerts escalate" />
      <RadioButtonGroup legend="Policy for servers (view only)" options={options} defaultValue="isolate" readOnly />
      <RadioButtonGroup legend="Policy for test hosts (disabled)" options={options} defaultValue="monitor" disabled />
    </div>
  ),
};

export const Playground: Story = {};
