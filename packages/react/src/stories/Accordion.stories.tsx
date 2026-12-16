import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Accordion as Accordion } from '../index';

// CMP-024 Accordion (Preview). All data is sample data.
const ITEMS = [
  { id: 'notify', title: 'Notification rules', content: <p>Critical alerts notify the SOC analyst on duty (sample) at once. High alerts are grouped every 15 minutes.</p> },
  { id: 'retention', title: 'Retention: how long alerts are kept', content: <p>Closed alerts are kept for 400 days (sample), then deleted.</p> },
  { id: 'advanced', title: 'Advanced settings: suppression and approval chain', content: <p>Suppression rules need approval from the security lead (sample).</p> },
  { id: 'audit', title: 'Audit export', disabled: true, content: <p>Audit export</p> },
];

const meta = {
  title: 'Preview/Accordion',
  component: Accordion,
  args: { items: ITEMS, defaultOpen: ['notify'], size: 'md', flush: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, items: { control: false } },
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Flush: Story = { args: { flush: true, defaultOpen: [] } };
export const Playground: Story = {};
