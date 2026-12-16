import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_ComboBox as ComboBox, preview_MultiSelect as MultiSelect } from '../index';

// CMP-005 Select and dropdown: combo box and multiselect variants (Preview). All data is sample data.
const HOSTS = Array.from({ length: 24 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0');
  return { id: `h${n}`, label: `host-sample-${n}`, description: `10.0.0.${10 + i + 1}`, disabled: i === 5 };
});

function Fields({ invalid, disabled }: { invalid: boolean; disabled: boolean }) {
  const [host, setHost] = useState<string | null>('h03');
  const [hosts, setHosts] = useState<string[]>(['h01', 'h02']);
  const [zones, setZones] = useState<string[]>([]);
  return (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)', maxInlineSize: '20rem' }}>
      <ComboBox label="Host" items={HOSTS} value={host} onChange={setHost} helperText="Type a name or an IP address" invalid={invalid} invalidText="Choose a host that reports to this sensor." disabled={disabled} />
      <MultiSelect label="Affected hosts" items={HOSTS} value={hosts} onChange={setHosts} filterable itemName="hosts" disabled={disabled} />
      <MultiSelect
        label="Network zones"
        items={[
          { id: 'dmz', label: 'DMZ' },
          { id: 'corp', label: 'Corporate' },
          { id: 'ot', label: 'Operational technology' },
        ]}
        value={zones}
        onChange={setZones}
        itemName="zones"
        placeholder="All zones"
        disabled={disabled}
      />
    </div>
  );
}

const meta = {
  title: 'Preview/Combo box and multiselect',
  component: Fields,
  args: { invalid: false, disabled: false },
} satisfies Meta<typeof Fields>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Invalid: Story = { args: { invalid: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Open: Story = {
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector<HTMLInputElement>('[role="combobox"]');
    box?.focus();
    box?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
  },
};
export const Playground: Story = {};
