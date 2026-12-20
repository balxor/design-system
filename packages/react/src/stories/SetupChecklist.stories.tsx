import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Button as Button } from '../index';
import { preview_SetupChecklist as SetupChecklist, type SetupStep } from '../index';

// CMP-064 Setup checklist (Labs)
const STEPS: SetupStep[] = [
  { id: 'source', title: 'Connect a log source', done: true, description: 'Send the logs of at least one firewall or server.' },
  { id: 'assets', title: 'Import the assets', done: true, description: 'Import the list of servers and network devices.' },
  { id: 'rule', title: 'Create a detection rule', done: false, duration: 'About 5 minutes', description: 'Choose the conditions that create an alert.', action: <Button size="sm">Create rule</Button> },
  { id: 'notify', title: 'Choose who is notified', done: false, duration: 'About 2 minutes', description: 'Add the people or the group that receives the alerts.', action: <Button size="sm">Add recipients</Button> },
  { id: 'test', title: 'Send a test alert', done: false, duration: 'About 1 minute', description: 'Check that the alert arrives.', action: <Button size="sm">Send test alert</Button> },
];

const meta = {
  title: 'Preview/Setup checklist',
  component: SetupChecklist,
  args: { title: 'Set up threat detection', description: 'Alerts start when the first rule is active.', steps: STEPS, onDismiss: () => {} },
  argTypes: { steps: { control: false }, description: { control: 'text' }, completeText: { control: 'text' } },
  decorators: [(Story) => <div style={{ maxInlineSize: 640 }}><Story /></div>],
} satisfies Meta<typeof SetupChecklist>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Complete: Story = { args: { steps: STEPS.map((s) => ({ ...s, done: true })), completeText: 'Threat detection is ready. You can hide this list.' } };
export const Interactive: Story = {
  render: (args) => {
    const [done, setDone] = useState<string[]>([]);
    return <SetupChecklist {...args} steps={STEPS.map((s) => ({ ...s, done: done.includes(s.id), action: <Button size="sm" onClick={() => setDone([...done, s.id])}>Mark as complete</Button> }))} />;
  },
};
export const Playground: Story = {};
