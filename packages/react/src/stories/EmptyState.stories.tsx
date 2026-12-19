import type { Meta, StoryObj } from '@storybook/react-vite';
import { Inbox, Plus, SearchX } from '@balxor/icons';
import { preview_Button as Button, preview_Link as Link, preview_Tile as Tile } from '../index';
import { preview_EmptyState as EmptyState, preview_ErrorPage as ErrorPage, type ErrorPageProps } from '../index';

// CMP-054 Empty state and error page (Preview candidate). All data is sample data.
const meta = {
  title: 'Preview/Empty state and error page',
  component: EmptyState,
  args: {
    title: 'No detection rules yet',
    children: 'A rule raises an alert when an event matches its conditions. Create the first rule, or import rules from a file.',
    icon: Inbox,
    size: 'md',
    headingLevel: 2,
    actions: (
      <>
        <Button icon={Plus}>Create rule</Button>
        <Button kind="ghost">Import rules</Button>
      </>
    ),
  },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md'] }, icon: { control: false }, actions: { control: false } },
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoResults: Story = {
  name: 'No results in a tile',
  render: () => (
    <div style={{ maxInlineSize: '30rem' }}>
      <Tile title="Alerts">
        <EmptyState title="No alerts match the filters" size="sm" headingLevel={4} icon={SearchX} actions={<Button kind="tertiary" size="sm">Clear all filters</Button>}>
          Severity: Critical. Site: Surabaya (sample).
        </EmptyState>
      </Tile>
    </div>
  ),
};

export const NotFound: Story = {
  name: 'Error page, not found',
  render: () => <ErrorPage kind="not-found" actions={<Link href="#home">Go to the Security overview</Link>} />,
};
export const NoAccess: Story = {
  name: 'Error page, no access',
  render: () => <ErrorPage kind="no-access" actions={<Link href="#home">Go to the Security overview</Link>} />,
};
export const Failed: Story = {
  name: 'Error page, failed',
  render: () => <ErrorPage kind="failed" reference="req-sample-7f3a" actions={<Button>Try again</Button>} />,
};
export const Maintenance: Story = {
  name: 'Error page, maintenance',
  render: () => (
    <ErrorPage kind="maintenance" actions={<Link href="#status">View status page</Link>}>
      Maintenance ends on 19 December 2026 at 23:00. Your data is not affected.
    </ErrorPage>
  ),
};

export const Playground: Story = {};

export const ErrorPagePlayground: StoryObj<ErrorPageProps> = {
  name: 'Error page playground',
  args: { kind: 'not-found', reference: '', actions: <Button>Try again</Button> },
  argTypes: { kind: { control: 'select', options: ['not-found', 'no-access', 'failed', 'maintenance'] }, actions: { control: false }, children: { control: 'text' } },
  render: (args) => <ErrorPage {...args} title={args.title || undefined} />,
};
