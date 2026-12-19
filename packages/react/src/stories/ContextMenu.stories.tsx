import type { Meta, StoryObj } from '@storybook/react-vite';
import { fireEvent } from 'storybook/test';
import { preview_OverflowMenu as OverflowMenu, type MenuItem } from '../index';
import { preview_ContextMenu as ContextMenu } from '../index';

// CMP-023 Menu: context menu variant (Preview). All data is sample data.
const HOSTS = [
  { name: 'host-sample-01', owner: 'Rina Hartono (sample)' },
  { name: 'host-sample-02', owner: 'Budi Santoso (sample)' },
  { name: 'host-sample-03', owner: 'Dewi Lestari (sample)' },
];
const actions = (host: string): MenuItem[] => [
  { label: `Open ${host}` },
  { label: 'Copy address' },
  { label: 'Contain host', danger: true, divider: true },
];

const meta = {
  title: 'Preview/Context menu',
  component: ContextMenu,
  args: { label: 'Actions for the host', size: 'md', items: [], children: null },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, items: { control: false }, children: { control: false } },
  render: (args) => (
    <ContextMenu {...args} items={(target) => actions(target.closest('li')?.dataset.host ?? HOSTS[0].name)}>
      <p>Right-click a host, or focus its menu button and press the Menu key. The menu button has the same actions.</p>
      <ul style={{ margin: 0, padding: 0, listStyle: 'none', minBlockSize: '20rem', maxInlineSize: 'var(--dt-width-overlay-md)' }}>
        {HOSTS.map((h) => (
          <li key={h.name} data-host={h.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingInlineStart: 'var(--dt-spacing-05)', background: 'var(--dt-layer-01)' }}>
            <span>
              {h.name}, {h.owner}
            </span>
            <OverflowMenu label={`Actions for ${h.name}`} items={actions(h.name)} />
          </li>
        ))}
      </ul>
    </ContextMenu>
  ),
} satisfies Meta<typeof ContextMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Open: Story = {
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector('li');
    const box = row?.getBoundingClientRect();
    if (row && box) fireEvent.contextMenu(row, { clientX: box.left + 80, clientY: box.top + 24 });
  },
};

export const Playground: Story = {};
