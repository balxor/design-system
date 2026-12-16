import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_CodeSnippet as CodeSnippet } from '../index';

// CMP-033 Code snippet (Preview). All data is sample data.
const EVENT = `{
  "rule": "credential-dumping-sample-a",
  "host": "host-sample-01",
  "detected": "2026-12-15T09:12:04Z",
  "process": {
    "name": "sample-tool.exe",
    "parent": "cmd.exe",
    "user": "SAMPLE\\\\analyst"
  },
  "target": "lsass.exe",
  "access": "0x1010",
  "severity": "critical",
  "sensor": "endpoint-agent-sample",
  "version": "4.2.0",
  "tags": ["credential-access", "sample"],
  "score": 92,
  "status": "investigating"
}`;

const meta = {
  title: 'Preview/Code snippet',
  component: CodeSnippet,
  args: { type: 'single', label: 'Containment command', children: 'dtrust hosts contain --host host-sample-01 --reason <reason>' },
  argTypes: { type: { control: 'inline-radio', options: ['inline', 'single', 'multi'] } },
} satisfies Meta<typeof CodeSnippet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)', maxInlineSize: '40rem', paddingBlockStart: 'var(--dt-spacing-07)' }}>
      <p style={{ margin: 0 }}>
        The rule ID is <CodeSnippet type="inline">credential-dumping-sample-a</CodeSnippet>.
      </p>
      <CodeSnippet label="Containment command">{'dtrust hosts contain --host host-sample-01 --reason <reason>'}</CodeSnippet>
      <CodeSnippet type="multi" label="Raw event">{EVENT}</CodeSnippet>
    </div>
  ),
};

export const Playground: Story = {};
