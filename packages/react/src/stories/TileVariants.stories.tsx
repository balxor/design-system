import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { preview_KeyFigure as KeyFigure, preview_PropertyList as PropertyList } from '../index';
import { preview_ClickableTile as ClickableTile, preview_ExpandableTile as ExpandableTile, preview_TileGroup as TileGroup } from '../index';

// CMP-019 Tile: clickable, selectable and expandable variants (Preview). All data is sample data.
const meta = {
  title: 'Preview/Tile variants',
  component: ClickableTile,
  args: { title: 'Detection rules', href: '#rules', children: '128 rules, 4 changed this week', disabled: false },
  decorators: [(Story) => <div style={{ maxInlineSize: 'var(--dt-width-overlay-lg)' }}>{Story()}</div>],
} satisfies Meta<typeof ClickableTile>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The whole tile is one link. */
export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-05)', gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))' }}>
      <ClickableTile {...args} />
      <ClickableTile title="Sensors" href="#sensors">
        <KeyFigure label="Connected" value="42" />
      </ClickableTile>
      <ClickableTile title="Archive" href="#archive" disabled>
        Needs the auditor role
      </ClickableTile>
    </div>
  ),
};

/** Radio buttons for one choice, checkboxes for several. */
export const Selectable: Story = {
  render: () => {
    const [plan, setPlan] = useState<'all' | 'critical' | 'custom' | null>('critical');
    const [sources, setSources] = useState<string[]>(['firewall', 'endpoint']);
    return (
      <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)' }}>
        <TileGroup
          legend="Which alerts reach the on-call analyst?"
          value={plan}
          onChange={setPlan}
          options={[
            { value: 'all', title: 'All alerts', description: 'About 120 messages a day' },
            { value: 'critical', title: 'Critical and high', description: 'About 9 messages a day' },
            { value: 'custom', title: 'Custom rule', description: 'Needs the administrator role', disabled: true },
          ]}
        />
        <TileGroup
          multiple
          legend="Log sources"
          value={sources}
          onChange={setSources}
          helperText="Each source adds to the storage the team uses"
          options={[
            { value: 'firewall', title: 'Firewall' },
            { value: 'endpoint', title: 'Endpoints' },
            { value: 'identity', title: 'Identity provider' },
          ]}
        />
      </div>
    );
  },
};

/** The title opens more content. */
export const Expandable: Story = {
  render: () => {
    const details = (
      <PropertyList
        items={[
          { label: 'Longest', value: '2 h 10 min' },
          { label: 'Shortest', value: '4 min' },
        ]}
      />
    );
    return (
      <div style={{ display: 'grid', gap: 'var(--dt-spacing-05)', alignItems: 'start', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))' }}>
        <ExpandableTile title="Time to respond" details={details}>
          <KeyFigure label="Median, last 30 days" value="18 min" />
        </ExpandableTile>
        <ExpandableTile title="Time to contain" defaultOpen details={details}>
          <KeyFigure label="Median, last 30 days" value="42 min" />
        </ExpandableTile>
      </div>
    );
  },
};

export const Playground: Story = {};
