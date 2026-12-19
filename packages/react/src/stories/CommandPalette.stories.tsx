import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useState } from 'react';
import { fn } from 'storybook/test';
import {
  preview_Button as Button,
  preview_CommandPalette as CommandPalette,
  preview_useCommandPaletteShortcut as useCommandPaletteShortcut,
  type Command,
} from '../index';

// CMP-025 Command palette
const COMMANDS: Command[] = [
  { id: 'create', label: 'Create incident', group: 'Actions', shortcut: 'C', run: fn() },
  { id: 'export', label: 'Export alerts', group: 'Actions', run: fn() },
  { id: 'host', label: 'host-sample-01', group: 'Records', detail: 'Asset', run: fn() },
  { id: 'reports', label: 'Detection rules', group: 'Pages', run: fn() },
];

const meta = {
  title: 'Preview/Command palette',
  component: CommandPalette,
  args: { open: false, commands: COMMANDS, recent: [COMMANDS[2]], onClose: fn() },
  argTypes: { commands: { control: false }, recent: { control: false } },
} satisfies Meta<typeof CommandPalette>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);
    const show = useCallback(() => setOpen(true), []);
    useCommandPaletteShortcut(show);
    return (
      <>
        <Button kind="secondary" onClick={show}>Search or run a command (Ctrl K)</Button>
        <CommandPalette {...args} open={open} onClose={() => setOpen(false)} />
      </>
    );
  },
};

/** A request that matches no result can go to the AI feature of the product. */
export const WithAIRequests: Story = {
  args: { open: true, onAsk: fn() },
  play: async ({ canvasElement, userEvent }) => {
    const field = canvasElement.querySelector<HTMLInputElement>('[role="combobox"]');
    if (field) await userEvent.type(field, 'Which hosts missed the last scan?');
  },
};

export const Playground: Story = { args: { open: true } };
