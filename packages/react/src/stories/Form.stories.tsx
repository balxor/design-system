import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Button as Button, preview_Select as Select, preview_TextInput as TextInput, preview_DatePicker as DatePicker, preview_Form as Form, preview_FormGroup as FormGroup, preview_NumberInput as NumberInput, preview_RadioButtonGroup as RadioButtonGroup, preview_Toggle as Toggle, type FormError } from '../index';

// CMP-030 Form (Preview), laid out by PAT-006. All data is sample data.
const meta = {
  title: 'Preview/Form',
  component: Form,
  args: { title: 'Create incident', description: 'Groups related alerts and assigns an owner.', variant: 'page', submitting: false, actions: null, children: null },
  argTypes: { variant: { control: 'inline-radio', options: ['page', 'panel', 'dialog'] }, actions: { control: false }, children: { control: false } },
} satisfies Meta<typeof Form>;
export default meta;
type Story = StoryObj<typeof meta>;

function IncidentForm({ variant, submitting }: { variant: 'page' | 'panel' | 'dialog'; submitting?: boolean }) {
  const [errors, setErrors] = useState<FormError[]>([]);
  const [name, setName] = useState('');
  // Primary first in the markup. The panel and dialog variants show it on the right (PAT-006).
  const actions = (
    <>
      <Button type="submit" loading={submitting} loadingText="Creating">Create incident</Button>
      <Button kind="secondary" type="button">Cancel</Button>
    </>
  );
  return (
    <div style={{ maxInlineSize: variant === 'page' ? 'var(--dt-width-overlay-lg)' : 'var(--dt-width-overlay-md)' }}>
      <Form
        title="Create incident"
        description="Groups related alerts and assigns an owner."
        variant={variant}
        submitting={submitting}
        errors={errors}
        onSubmit={() => setErrors(name ? [] : [{ fieldId: 'incident-name', message: 'Enter an incident name' }])}
        actions={actions}
      >
        <FormGroup legend="Details">
          <TextInput id="incident-name" label="Incident name" placeholder="Phishing campaign (sample)" value={name} onChange={(e) => setName(e.target.value)} invalid={errors.length > 0} invalidText={errors[0]?.message} />
          <RadioButtonGroup legend="Severity" options={[{ value: 'critical', label: 'Critical' }, { value: 'high', label: 'High' }, { value: 'medium', label: 'Medium' }, { value: 'low', label: 'Low' }]} defaultValue="high" orientation="horizontal" />
          <DatePicker label="Detected on" today="2026-12-15" defaultValue="2026-12-15" />
        </FormGroup>
        <FormGroup legend="Response" description="Optional. You can change these after the incident is created.">
          <Select label="Owner">
            <option>SOC analyst on duty (sample)</option>
            <option>Incident response lead (sample)</option>
          </Select>
          <NumberInput label="Response target (hours)" defaultValue={4} min={1} max={72} helperText="1 to 72 hours" />
          <Toggle label="Notify the asset owners" defaultChecked />
        </FormGroup>
      </Form>
    </div>
  );
}

export const Default: Story = { render: () => <IncidentForm variant="page" /> };
export const Panel: Story = { render: () => <IncidentForm variant="panel" /> };
export const Submitting: Story = { render: () => <IncidentForm variant="page" submitting /> };
export const Playground: Story = { render: (args) => <IncidentForm variant={args.variant ?? 'page'} submitting={args.submitting} /> };
