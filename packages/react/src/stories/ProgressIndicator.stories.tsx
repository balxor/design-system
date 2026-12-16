import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_ProgressIndicator as ProgressIndicator } from '../index';

// CMP-032 Progress indicator (Preview).
const STEPS = [
  { label: 'Details', description: 'Title and severity' },
  { label: 'Evidence', description: 'Files and alerts' },
  { label: 'Assignment' },
  { label: 'Review' },
];

const meta = {
  title: 'Preview/Progress indicator',
  component: ProgressIndicator,
  args: { label: 'Create incident steps', steps: STEPS, current: 2, vertical: false },
  argTypes: { steps: { control: false } },
  render: (args) => {
    const [current, setCurrent] = useState(args.current);
    return <ProgressIndicator {...args} current={current} onSelect={setCurrent} />;
  },
} satisfies Meta<typeof ProgressIndicator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithError: Story = { args: { steps: [STEPS[0], { ...STEPS[1], state: 'error' }, STEPS[2], STEPS[3]] } };
export const Vertical: Story = { args: { vertical: true } };
export const Playground: Story = {};
