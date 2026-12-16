import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_QueryEditor as QueryEditor, type QueryField } from '../index';

// CMP-045 Query editor (Preview). All data is sample data.
const FIELDS: QueryField[] = [
  { name: 'service', description: 'Service name', values: ['checkout-sample', 'search-sample', 'login-sample'] },
  { name: 'level', description: 'Log level', values: ['error', 'warn', 'info', 'debug'] },
  { name: 'host', description: 'Host name', values: ['host-sample-01', 'host-sample-02'] },
  { name: 'status', description: 'HTTP status', values: ['200', '404', '500', '503'] },
];

function Editor({ initial, invalidText, disabled }: { initial: string; invalidText?: string; disabled: boolean }) {
  const [q, setQ] = useState(initial);
  const [ran, setRan] = useState('');
  return (
    <div style={{ maxInlineSize: '40rem', display: 'grid', gap: 'var(--dt-spacing-05)' }}>
      <QueryEditor
        label="Search logs"
        value={q}
        onChange={setQ}
        onSubmit={setRan}
        fields={FIELDS}
        history={['level:error AND service:checkout-sample', 'status:503']}
        placeholder="For example: level:error AND NOT service:search-sample"
        helperText="Fields: service, level, host and status. Combine them with AND, OR and NOT."
        invalidText={invalidText}
        disabled={disabled}
      />
      {ran && <p style={{ margin: 0 }}>Last run: {ran}</p>}
    </div>
  );
}

const meta = {
  title: 'Preview/Query editor',
  component: Editor,
  args: { initial: 'level:error AND (service:checkout-sample OR status:503) AND NOT host:host-sample-02', invalidText: undefined, disabled: false },
} satisfies Meta<typeof Editor>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { initial: '' } };
export const UnknownField: Story = { args: { initial: 'lvl:error', invalidText: 'Unknown field "lvl". Fields: service, level, host, status.' } };
export const Disabled: Story = { args: { disabled: true } };
export const Playground: Story = {};
