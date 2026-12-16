import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_DatePicker as DatePicker } from '../index';

// CMP-028 Date picker (Preview). "Today" is fixed so screenshots stay the same.
const meta = {
  title: 'Preview/Date picker',
  component: DatePicker,
  args: { label: 'Review due date', variant: 'single', today: '2026-12-15', defaultValue: '2026-12-18', min: '2026-12-01', max: '2027-12-31', size: 'md', disabled: false, readOnly: false },
  argTypes: { variant: { control: 'inline-radio', options: ['simple', 'single', 'range'] }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)', maxInlineSize: 'var(--dt-width-overlay-sm)' }}>
      <DatePicker label="Review due date" today="2026-12-15" defaultValue="2026-12-18" />
      <DatePicker label="Reporting period" variant="range" today="2026-12-15" defaultValue="2026-12-01" defaultEndValue="2026-12-14" />
      <DatePicker label="Certificate expiry" variant="simple" today="2026-12-15" defaultValue="2027-13-01" invalidText="Enter a date as YYYY-MM-DD" />
      <DatePicker label="Incident opened (view only)" today="2026-12-15" defaultValue="2026-12-15" readOnly />
    </div>
  ),
};

export const Playground: Story = {};
