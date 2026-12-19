import type { Meta, StoryObj } from '@storybook/react-vite';
import { HardDrive, LayoutDashboard, ListChecks, Search as SearchIcon, ShieldAlert, Siren } from '@balxor/icons';
import {
  preview_Button as Button,
  preview_Content as Content,
  preview_Header as Header,
  preview_SideNav as SideNav,
  type SideNavGroup,
  type SideNavItem,
} from '../index';

// CMP-014 UI shell
const meta = {
  title: 'Preview/UI shell',
  component: Header,
  parameters: { layout: 'fullscreen' },
  args: { productName: 'DTrust Security', theme: 'g100' },
  argTypes: { theme: { control: 'inline-radio', options: ['white', 'g10', 'g90', 'g100'] } },
} satisfies Meta<typeof Header>;
export default meta;
type Story = StoryObj<typeof meta>;

const GROUPED: Array<SideNavItem | SideNavGroup> = [
  { label: 'Overview', href: '#overview', icon: LayoutDashboard },
  {
    label: 'Investigate',
    icon: ShieldAlert,
    items: [
      { label: 'Alerts', href: '#alerts', current: true },
      { label: 'Incidents', href: '#incidents' },
    ],
  },
  {
    label: 'Inventory',
    icon: HardDrive,
    items: [
      { label: 'Hosts', href: '#hosts' },
      { label: 'Network devices', href: '#devices' },
    ],
  },
  { label: 'On call', href: '#on-call', icon: Siren },
  { label: 'Detection rules', href: '#rules', icon: ListChecks },
];

function GroupedShell({ defaultRail }: { defaultRail: boolean }) {
  return (
    <>
      <Header productName="DTrust Security" />
      <div className="dt--shell">
        <SideNav label="Security" items={GROUPED} collapsible defaultRail={defaultRail} />
        <Content>
          <div>
            <h1>Alerts</h1>
            <p>Alerts from every sensor, newest first.</p>
          </div>
        </Content>
      </div>
    </>
  );
}

export const Default: Story = {
  render: (args) => (
    <>
      <Header {...args}>
        <Button kind="ghost" icon={SearchIcon}>Search or run a command</Button>
      </Header>
      <div className="dt--shell">
      <SideNav
        label="Main"
        items={[
          { label: 'Overview', href: '#overview', current: true },
          { label: 'Alerts', href: '#alerts' },
          { label: 'Assets', href: '#assets' },
        ]}
      />
      <Content>
        <div>
          <h1>Security overview</h1>
          <p>Open alerts, incidents in progress and the health of the sensors that feed them.</p>
        </div>
      </Content>
      </div>
    </>
  ),
};

/** Links grouped by area. The button at the end collapses the navigation to icons. */
export const Groups: Story = { render: () => <GroupedShell defaultRail={false} /> };

/** The collapsed navigation. The name of an item appears on hover and focus. */
export const Rail: Story = { render: () => <GroupedShell defaultRail /> };

export const Playground: Story = {};
