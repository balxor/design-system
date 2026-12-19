import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_AnchorNav as AnchorNav } from '../index';

// CMP-053 Anchor navigation (Preview candidate). All data is sample data.
const ITEMS = [
  { id: 'general', label: 'General' },
  { id: 'conditions', label: 'Conditions', items: [{ id: 'source', label: 'Source' }, { id: 'threshold', label: 'Threshold' }] },
  { id: 'notify', label: 'Notifications', error: '2 errors' },
  { id: 'schedule', label: 'Schedule' },
];
const SECTIONS = ITEMS.flatMap((i) => [i, ...(i.items ?? [])]);

const meta = {
  title: 'Preview/Anchor navigation',
  component: AnchorNav,
  args: { items: ITEMS, label: 'On this page', orientation: 'vertical' },
  argTypes: { orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] }, items: { control: 'object' } },
  render: (args) => {
    const vertical = args.orientation === 'vertical';
    return (
      <div style={vertical ? { display: 'flex', flexWrap: 'wrap', gap: 'var(--dt-spacing-07)', alignItems: 'flex-start' } : undefined}>
        <div style={{ position: 'sticky', insetBlockStart: 0, zIndex: 1, flex: '0 0 12rem', background: 'var(--dt-background)' }}>
          <AnchorNav {...args} />
        </div>
        <div style={{ flex: '1 1 16rem' }}>
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} style={{ minBlockSize: '16rem', scrollMarginBlockStart: 'var(--dt-spacing-09)' }}>
              <h2>{s.label}</h2>
              <p>Fields of this section.</p>
            </section>
          ))}
        </div>
      </div>
    );
  },
} satisfies Meta<typeof AnchorNav>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Horizontal: Story = { args: { orientation: 'horizontal' } };
export const Playground: Story = {};
