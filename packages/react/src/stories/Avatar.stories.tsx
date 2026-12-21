import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Avatar as Avatar, preview_AvatarGroup as AvatarGroup, preview_Person as Person } from '../index';

// CMP-060 Avatar and person. All names are sample names.
const PEOPLE = [
  { name: 'Rina Hartono (sample)', detail: 'Analyst, shift A' },
  { name: 'Budi Santoso (sample)', detail: 'Analyst, shift B' },
  { name: 'Maya Putri (sample)', detail: 'Network engineer' },
  { name: 'Agus Wijaya (sample)', detail: 'Incident manager' },
  { name: 'Sari Lestari (sample)', detail: 'Contract owner' },
];
const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 } as const;

const meta = {
  title: 'Preview/Avatar and person',
  component: Person,
  args: { name: 'Rina Hartono (sample)', detail: 'Analyst, shift A', size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, color: { control: 'inline-radio', options: ['neutral', 'purple', 'gold'] }, detail: { control: 'text' } },
} satisfies Meta<typeof Person>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <Avatar name="Rina Hartono (sample)" size="sm" />
      <Avatar name="Rina Hartono (sample)" size="md" />
      <Avatar name="Rina Hartono (sample)" size="lg" />
    </div>
  ),
};
export const Unassigned: Story = {
  render: () => (
    <div style={row}>
      <Person />
      <Person size="md" detail="Assign someone in 30 minutes" />
      <Avatar size="lg" />
    </div>
  ),
};
export const Group: Story = {
  render: () => (
    <div style={{ ...row, minBlockSize: 320, alignItems: 'flex-start' }}>
      <AvatarGroup label="Assigned to incident 1042" people={PEOPLE} />
      <AvatarGroup label="Assigned to incident 1043" people={PEOPLE.slice(0, 2)} />
    </div>
  ),
};
// Purple marks the signed in user and gold a featured person. Neutral is the default.
export const Colors: Story = {
  render: () => (
    <div style={row}>
      <Person name="Rina Hartono (sample)" detail="Neutral" size="md" />
      <Person name="Budi Santoso (sample)" detail="Purple, signed in user" size="md" color="purple" />
      <Person name="Maya Putri (sample)" detail="Gold, featured" size="md" color="gold" />
    </div>
  ),
};
export const Playground: Story = {};
