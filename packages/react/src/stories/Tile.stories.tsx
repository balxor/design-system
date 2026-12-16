import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_KeyFigure as KeyFigure, preview_Tile as Tile } from '../index';

// CMP-019 Tile, base variant with key figures
const meta = {
  title: 'Preview/Tile',
  component: KeyFigure,
  args: { label: 'Critical alerts', value: '2', loading: false, unavailableText: 'Not available' },
  render: (args) => (
    <div style={{ maxInlineSize: 'var(--dt-width-overlay-sm)' }}>
      <Tile>
        <KeyFigure {...args} />
      </Tile>
    </div>
  ),
} satisfies Meta<typeof KeyFigure>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-05)', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
      <Tile>
        <KeyFigure label="Critical alerts" value="2" />
      </Tile>
      <Tile aria-busy>
        <KeyFigure label="Incidents contained this week" loading />
      </Tile>
      <Tile title="Mean time to respond" headingLevel={3}>
        <KeyFigure label="Last 30 days" />
      </Tile>
    </div>
  ),
};

export const Playground: Story = {};
