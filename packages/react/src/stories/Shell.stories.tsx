import type { Meta, StoryObj } from '@storybook/react-vite';
import { Search as SearchIcon } from '@balxor/icons';
import {
  preview_Button as Button,
  preview_Content as Content,
  preview_Header as Header,
  preview_SideNav as SideNav,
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

export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'var(--dt-width-side-nav) 1fr', gridTemplateRows: 'auto 1fr', minBlockSize: '100vh' }}>
      <div style={{ gridColumn: '1 / -1' }}>
        <Header {...args}>
          <Button kind="ghost" icon={SearchIcon}>Search or run a command</Button>
        </Header>
      </div>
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
  ),
};

export const Playground: Story = {};
