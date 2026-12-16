import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Header as Header, preview_NotificationPanel as NotificationPanel, type NotificationItem } from '../index';

// CMP-037 Notification panel (Preview). All data is sample data.
const ITEMS: NotificationItem[] = [
  { id: '1', kind: 'error', unread: true, title: 'Critical alert: credential dumping on host-sample-01', description: 'Assigned to you by the SOC analyst on duty (sample).', time: '5 min ago' },
  { id: '2', kind: 'warning', unread: true, title: 'Email gateway (sample) stopped reporting', time: '42 min ago' },
  { id: '3', kind: 'success', title: 'Incident INC-0042 (sample) closed', time: 'Today, 09:30' },
  { id: '4', kind: 'info', title: 'Weekly threat report ready', description: 'Covers 7 to 13 December.', time: 'Yesterday' },
];

function Demo({ items, open }: { items: NotificationItem[]; open?: boolean }) {
  const [list, setList] = useState(items);
  return (
    <div style={{ minBlockSize: '32rem' }}>
      <Header productName="DTrust Security">
        <NotificationPanel items={list} defaultOpen={open} viewAllHref="#notifications" onMarkAllRead={() => setList(list.map((i) => ({ ...i, unread: false })))} />
      </Header>
    </div>
  );
}

const meta = {
  title: 'Preview/Notification panel',
  component: NotificationPanel,
  parameters: { layout: 'fullscreen' },
  args: { items: ITEMS },
  argTypes: { items: { control: false } },
} satisfies Meta<typeof NotificationPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Demo items={ITEMS} open /> };
export const Empty: Story = { render: () => <Demo items={[]} open /> };
export const Playground: Story = { render: () => <Demo items={ITEMS} /> };
