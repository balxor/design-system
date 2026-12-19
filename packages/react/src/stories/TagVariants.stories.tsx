import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { preview_OperationalTag as OperationalTag, preview_SelectableTag as SelectableTag } from '../index';

// CMP-018 Tag: selectable and operational variants (Preview). All data is sample data.
const CATEGORIES = ['Phishing', 'Malware', 'Data loss', 'Policy'];

function Filters({ size, disabled }: { size: 'md' | 'lg'; disabled: boolean }) {
  const [on, setOn] = useState<string[]>(['Phishing']);
  return (
    <div role="group" aria-label="Alert categories" style={{ display: 'flex', gap: 'var(--dt-spacing-03)', flexWrap: 'wrap' }}>
      {CATEGORIES.map((c) => (
        <SelectableTag key={c} size={size} disabled={disabled} selected={on.includes(c)} onChange={(s) => setOn(s ? [...on, c] : on.filter((x) => x !== c))}>
          {c}
        </SelectableTag>
      ))}
    </div>
  );
}

const meta = {
  title: 'Preview/Tag variants',
  component: Filters,
  args: { size: 'md', disabled: false },
  argTypes: { size: { control: 'inline-radio', options: ['md', 'lg'] } },
} satisfies Meta<typeof Filters>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)', justifyItems: 'start' }}>
      <Filters size="md" disabled={false} />
      <Filters size="lg" disabled={false} />
      <Filters size="md" disabled />
    </div>
  ),
};

/** A tag that opens more detail. */
export const Operational: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dt-spacing-03)', alignItems: 'flex-start', minBlockSize: '10rem' }}>
      <OperationalTag color="purple" details="Adversaries send messages that ask for a password or run a file.">T1566 Phishing</OperationalTag>
      <OperationalTag color="teal" size="lg" details="Production, Jakarta data center (sample).">Zone A</OperationalTag>
      <OperationalTag disabled details="">Not mapped</OperationalTag>
    </div>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const tag = canvasElement.querySelector<HTMLElement>('[aria-haspopup="dialog"]');
    if (tag) await userEvent.click(tag);
  },
};

export const Playground: Story = {};
