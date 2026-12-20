import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_ConditionBuilder as ConditionBuilder, type ConditionField, type ConditionGroup } from '../index';

// CMP-058 Condition builder (Labs). All data is sample data.
const FIELDS: ConditionField[] = [
  { id: 'severity', label: 'Severity', type: 'select', options: [{ value: 'critical', label: 'Critical' }, { value: 'high', label: 'High' }, { value: 'medium', label: 'Medium' }, { value: 'low', label: 'Low' }] },
  { id: 'host', label: 'Host name', type: 'text' },
  { id: 'cpu', label: 'CPU usage', type: 'number', unit: '%' },
  { id: 'failed', label: 'Failed sign-ins', type: 'number' },
];
const VALUE: ConditionGroup = {
  id: 'root',
  match: 'all',
  conditions: [
    { id: 'a', field: 'severity', operator: 'any-of', value: ['critical', 'high'] },
    { id: 'b', field: 'host', operator: 'starts-with', value: 'db-sample' },
    {
      id: 'g',
      match: 'any',
      conditions: [
        { id: 'c', field: 'cpu', operator: 'gt', value: 90 },
        { id: 'd', field: 'failed', operator: 'gte', value: 20 },
      ],
    },
  ],
};

const meta = {
  title: 'Preview/Condition builder',
  component: ConditionBuilder,
  args: { label: 'Create an alert when', fields: FIELDS, value: VALUE, onChange: () => {} },
  argTypes: { fields: { control: 'object' }, value: { control: 'object' } },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <ConditionBuilder {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof ConditionBuilder>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { value: { id: 'root', match: 'all', conditions: [] } } };
export const Errors: Story = {
  args: {
    showErrors: true,
    value: { id: 'root', match: 'any', conditions: [{ id: 'a', field: 'severity', operator: 'is', value: null }, { id: 'b', field: 'host', operator: 'contains', value: '' }, { id: 'c', field: 'cpu', operator: 'gt', value: null }] },
  },
};
export const Disabled: Story = { args: { disabled: true } };
export const Playground: Story = {};
