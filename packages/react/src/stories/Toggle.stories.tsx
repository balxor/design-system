import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Toggle as Toggle } from '../index';

// CMP-008 Toggle (Preview)
const meta = {
  title: 'Preview/Toggle',
  component: Toggle,
  args: { label: 'Auto-isolate on critical', defaultChecked: true, size: 'md', showStateText: true, disabled: false, readOnly: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md'] } },
} satisfies Meta<typeof Toggle>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)', maxInlineSize: 'var(--dt-width-overlay-sm)' }}>
      <Toggle label="Auto-isolate on critical" defaultChecked />
      <Toggle label="Daily threat digest" />
      <Toggle label="Compact rows" size="sm" defaultChecked />
      <Toggle label="Audit logging (view only)" readOnly defaultChecked />
      <Toggle label="Share with threat feed (disabled)" disabled />
    </div>
  ),
};

export const Playground: Story = {};
