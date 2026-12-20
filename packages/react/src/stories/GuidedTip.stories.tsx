import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Button as Button, preview_Search as Search } from '../index';
import { preview_GuidedTip as GuidedTip } from '../index';

// CMP-065 Guided tip (Labs)
const meta = {
  title: 'Preview/Guided tip',
  component: GuidedTip,
  args: {
    open: true,
    onClose: () => {},
    steps: [
      { target: 'tip-search', title: 'Find a rule', text: 'Search by name, owner or severity.' },
      { target: 'tip-new', title: 'Create a rule', text: 'A new rule is a draft until you turn it on, so it creates no alerts while you edit it.' },
      { target: 'tip-export', title: 'Share the list', text: 'Export the rules as a file for your auditor.' },
    ],
  },
  argTypes: { steps: { control: 'object' } },
  render: (args) => {
    const [open, setOpen] = useState(args.open);
    const [query, setQuery] = useState('');
    return (
      <div style={{ display: 'grid', justifyItems: 'start', alignContent: 'start', gap: 24, minBlockSize: 360 }}>
        <Button kind="ghost" onClick={() => setOpen(true)}>
          Show tips
        </Button>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div id="tip-search">
            <Search label="Search rules" value={query} onChange={setQuery} />
          </div>
          <Button id="tip-new">New rule</Button>
          <Button id="tip-export" kind="secondary">
            Export
          </Button>
        </div>
        <GuidedTip {...args} open={open} onClose={() => setOpen(false)} />
      </div>
    );
  },
} satisfies Meta<typeof GuidedTip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LastStep: Story = { args: { step: 2 } };
export const OneTip: Story = { args: { steps: [{ target: 'tip-new', title: 'Copy an existing rule', text: 'Hold a rule and choose Duplicate to start from its conditions.' }] } };
export const Playground: Story = {};
