import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Button as Button, preview_Checkbox as Checkbox, preview_CheckboxGroup as CheckboxGroup, preview_Link as Link, preview_Popover as Popover, preview_Toggletip as Toggletip, preview_Tooltip as Tooltip } from '../index';
import { Download } from '@dtrust/icons';

// CMP-022 Popover, tooltip and toggletip (Preview). All data is sample data.
const meta = {
  title: 'Preview/Popover',
  component: Popover,
  args: { label: 'Filters', children: null },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dt-spacing-07)', alignItems: 'center', paddingBlockStart: 'var(--dt-spacing-09)' }}>
      <Tooltip label="Exports the visible rows as CSV">
        <Button kind="tertiary" icon={Download}>Export</Button>
      </Tooltip>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--dt-spacing-02)' }}>
        Mean time to respond
        <Toggletip label="About mean time to respond" action={<Link href="#metrics">How it is measured</Link>}>
          Time from detection to the first analyst action, averaged over the selected range.
        </Toggletip>
      </span>
      <Popover label="Filters">
        <CheckboxGroup legend="Alert source">
          <Checkbox label="Endpoint agents (sample)" defaultChecked />
          <Checkbox label="Network sensor (sample)" defaultChecked />
          <Checkbox label="Email gateway (sample)" />
        </CheckboxGroup>
      </Popover>
    </div>
  ),
};

export const Playground: Story = {
  render: (args) => (
    <Popover {...args}>
      <p style={{ margin: 0 }}>Popover content (sample).</p>
    </Popover>
  ),
};
