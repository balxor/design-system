import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_InlineLoading as InlineLoading, preview_ProgressBar as ProgressBar, preview_SkeletonText as SkeletonText } from '../index';

// CMP-016 Loading: inline loading, progress bar and skeleton
const meta = {
  title: 'Preview/Loading',
  component: ProgressBar,
  args: { label: 'Running vulnerability scan', helperText: 'Step 1 of 3, about 2 minutes left', status: 'active' },
  argTypes: { status: { control: 'inline-radio', options: ['active', 'error'] }, value: { control: { type: 'range', min: 0, max: 100 } } },
} satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)', maxInlineSize: 'var(--dt-width-overlay-md)' }}>
      <InlineLoading description="Loading alerts" />
      <InlineLoading status="finished" description="Alerts loaded" />
      <InlineLoading status="error" description="Alerts could not be loaded" />
      <ProgressBar {...args} />
      <ProgressBar label="Uploading log archive" value={40} helperText="40 of 100 MB" />
      <SkeletonText lines={3} />
    </div>
  ),
};

export const Playground: Story = { args: { value: 40 } };
