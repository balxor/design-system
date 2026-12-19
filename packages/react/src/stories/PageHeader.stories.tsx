import type { Meta, StoryObj } from '@storybook/react-vite';
import { Download, Plus } from '@balxor/icons';
import { preview_Breadcrumb as Breadcrumb, preview_Button as Button, preview_OverflowMenu as OverflowMenu, preview_StatusIndicator as StatusIndicator } from '../index';
import { preview_AnchorNav as AnchorNav, preview_PageHeader as PageHeader } from '../index';

// CMP-052 Page header (Preview candidate). All data is sample data.
const meta = {
  title: 'Preview/Page header',
  component: PageHeader,
  args: {
    title: 'Alerts',
    description: 'Alerts from every sensor, newest first.',
    actions: (
      <>
        <Button kind="secondary" icon={Download}>Export alerts</Button>
        <Button icon={Plus}>Create incident</Button>
      </>
    ),
  },
  argTypes: { breadcrumb: { control: false }, status: { control: false }, fields: { control: 'object' }, actions: { control: false }, navigation: { control: false } },
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ObjectDetails: Story = {
  name: 'Object details',
  args: {
    title: 'host-sample-01',
    description: undefined,
    breadcrumb: <Breadcrumb items={[{ label: 'Inventory', href: '#inventory' }, { label: 'Hosts', href: '#hosts' }]} />,
    status: <StatusIndicator kind="warning">Degraded</StatusIndicator>,
    fields: [
      { label: 'Address', value: '10.0.0.12' },
      { label: 'Owner', value: 'Rina Hartono (sample)' },
      { label: 'Site', value: 'Jakarta (sample)' },
      { label: 'Last scan', value: '18 December 2026, 22:00' },
    ],
    actions: (
      <>
        <Button>Contain host</Button>
        <OverflowMenu label="More actions for host-sample-01" items={[{ label: 'Scan now', onSelect: () => {} }, { label: 'Copy address', onSelect: () => {} }]} />
      </>
    ),
    navigation: <AnchorNav orientation="horizontal" label="Sections of host-sample-01" items={[{ id: 'overview', label: 'Overview' }, { id: 'alerts', label: 'Alerts' }, { id: 'software', label: 'Software' }, { id: 'history', label: 'History' }]} />,
  },
  render: (args) => (
    <>
      <PageHeader {...args} />
      {['Overview', 'Alerts', 'Software', 'History'].map((name) => (
        <section key={name} id={name.toLowerCase()}>
          <h2>{name}</h2>
          <p>Content of the section.</p>
        </section>
      ))}
    </>
  ),
};

export const Playground: Story = {};
