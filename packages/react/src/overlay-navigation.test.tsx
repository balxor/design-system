import { useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { preview_Breadcrumb as Breadcrumb, preview_MenuButton as MenuButton, preview_Modal as Modal, preview_OverflowMenu as OverflowMenu, preview_Pagination as Pagination, preview_Popover as Popover, preview_SidePanel as SidePanel, preview_Tabs as Tabs, preview_Toggletip as Toggletip, preview_Tooltip as Tooltip } from './index';
import { expectNoAxeViolations } from './test-utils';

function ModalDemo({ onPrimary = () => {} }: { onPrimary?: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Contain host</button>
      <Modal open={open} onClose={() => setOpen(false)} kind="danger" label="host-sample-01" title="Contain this host?" primaryText="Contain host" onPrimary={onPrimary}>
        The host loses network access until it is released.
      </Modal>
    </>
  );
}

describe('CMP-020 Modal', () => {
  it('moves focus in, keeps it inside, closes with Escape and returns focus', async () => {
    render(<ModalDemo />);
    const opener = screen.getByRole('button', { name: 'Contain host' });
    await userEvent.click(opener);
    const dialog = screen.getByRole('alertdialog', { name: 'Contain this host?' });
    expect(dialog).toHaveAccessibleDescription('The host loses network access until it is released.');
    expect(within(dialog).getByRole('button', { name: 'Close' })).toHaveFocus();
    await userEvent.tab();
    await userEvent.tab();
    expect(within(dialog).getByRole('button', { name: 'Contain host' })).toHaveFocus();
    await userEvent.tab();
    expect(within(dialog).getByRole('button', { name: 'Close' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it('runs the primary action and has no accessibility violations', async () => {
    const onPrimary = vi.fn();
    render(<ModalDemo onPrimary={onPrimary} />);
    await userEvent.click(screen.getByRole('button', { name: 'Contain host' }));
    await expectNoAxeViolations(document.body);
    await userEvent.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Contain host' }));
    expect(onPrimary).toHaveBeenCalled();
  });
});

describe('CMP-021 Side panel', () => {
  it('opens as a dialog, closes with Escape and returns focus', async () => {
    function Demo() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button onClick={() => setOpen(true)}>Open alert</button>
          <SidePanel open={open} onClose={() => setOpen(false)} title="Credential dumping" subtitle="host-sample-01">
            <p>Details</p>
          </SidePanel>
        </>
      );
    }
    render(<Demo />);
    const opener = screen.getByRole('button', { name: 'Open alert' });
    await userEvent.click(opener);
    expect(screen.getByRole('dialog', { name: 'Credential dumping' })).toBeInTheDocument();
    await expectNoAxeViolations(document.body);
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it('is a named complementary region as a push panel', () => {
    render(
      <SidePanel open onClose={() => {}} title="Filters" variant="push">
        <p>Content</p>
      </SidePanel>,
    );
    expect(screen.getByRole('complementary', { name: 'Filters' })).toBeInTheDocument();
  });
});

describe('CMP-022 Popover, tooltip and toggletip', () => {
  it('shows a tooltip on focus that describes the trigger and hides it with Escape', async () => {
    render(
      <Tooltip label="Exports the visible rows as CSV">
        <button>Export</button>
      </Tooltip>,
    );
    const button = screen.getByRole('button', { name: 'Export' });
    await userEvent.tab();
    expect(button).toHaveAccessibleDescription('Exports the visible rows as CSV');
    expect(screen.getByRole('tooltip')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('tooltip', { hidden: true })).not.toBeVisible();
  });

  it('opens a toggletip with a button and closes it with Escape', async () => {
    render(<Toggletip label="About mean time to respond">Time from detection to the first analyst action.</Toggletip>);
    const button = screen.getByRole('button', { name: 'About mean time to respond' });
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Time from detection to the first analyst action.')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveFocus();
  });

  it('moves focus into a popover and closes it on a click outside', async () => {
    render(
      <div>
        <p>Outside</p>
        <Popover label="Filters">
          <label>
            Host <input />
          </label>
        </Popover>
      </div>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Filters' }));
    expect(screen.getByRole('textbox', { name: 'Host' })).toHaveFocus();
    await expectNoAxeViolations(document.body);
    await userEvent.click(screen.getByText('Outside'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows only the icon of its trigger, and opens to the side where it fits', async () => {
    const box = vi.spyOn(HTMLDivElement.prototype, 'getBoundingClientRect').mockReturnValue({ left: -60, right: 260, width: 320 } as DOMRect);
    render(
      <Popover label="Columns" align="end" hideLabel>
        <label>
          Host <input type="checkbox" />
        </label>
      </Popover>,
    );
    const trigger = screen.getByRole('button', { name: 'Columns' });
    expect(trigger).toHaveClass('dt--btn--icon-only');
    await userEvent.click(trigger);
    expect(screen.getByRole('dialog', { name: 'Columns' })).toHaveClass('dt--floating--start');
    box.mockRestore();
  });
});

describe('CMP-023 Menu', () => {
  const items = (onSelect: () => void) => [
    { label: 'Assign to me', onSelect },
    { label: 'Open in new tab', disabled: true },
    { label: 'Contain host', onSelect },
    { label: 'Close as false positive', danger: true, divider: true, onSelect },
  ];

  it('opens with the keyboard, skips disabled items, jumps by letter and returns focus', async () => {
    const onSelect = vi.fn();
    render(<OverflowMenu label="Actions for host-sample-01" items={items(onSelect)} />);
    const trigger = screen.getByRole('button', { name: 'Actions for host-sample-01' });
    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(await screen.findByRole('menuitem', { name: 'Assign to me' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Contain host' })).toHaveFocus();
    await userEvent.keyboard('a');
    expect(screen.getByRole('menuitem', { name: 'Assign to me' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('runs an item and closes, and has no accessibility violations', async () => {
    const onSelect = vi.fn();
    render(<MenuButton label="Bulk actions" items={items(onSelect)} />);
    await userEvent.click(screen.getByRole('button', { name: 'Bulk actions' }));
    expect(screen.getByRole('menu', { name: 'Bulk actions' })).toBeInTheDocument();
    await expectNoAxeViolations(document.body);
    await userEvent.click(screen.getByRole('menuitem', { name: 'Close as false positive' }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});

describe('CMP-010 Tabs', () => {
  const tabs = [
    { id: 'details', label: 'Details', content: <p>Detail text</p> },
    { id: 'timeline', label: 'Timeline', content: <p>Timeline text</p> },
    { id: 'raw', label: 'Raw event', disabled: true, content: <p>Raw</p> },
    { id: 'notes', label: 'Notes', content: <p>Notes text</p> },
  ];

  it('selects with the arrow keys, skips disabled tabs and wraps', async () => {
    render(<Tabs label="Alert details" tabs={tabs} />);
    await userEvent.tab();
    expect(screen.getByRole('tab', { name: 'Details' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Notes' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Notes' })).toHaveTextContent('Notes text');
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Details' })).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Notes' })).toHaveFocus();
  });

  it('waits for Enter in manual mode and has no accessibility violations', async () => {
    const { container } = render(<Tabs label="Alert details" tabs={tabs} activation="manual" />);
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Timeline' })).toHaveAttribute('aria-selected', 'false');
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('tab', { name: 'Timeline' })).toHaveAttribute('aria-selected', 'true');
    await expectNoAxeViolations(container);
  });
});

describe('CMP-012 Breadcrumb', () => {
  it('marks the current page and collapses middle levels into a menu', async () => {
    const { container } = render(
      <Breadcrumb
        items={[
          { label: 'Security', href: '#security' },
          { label: 'Assets', href: '#assets' },
          { label: 'Data center (sample)', href: '#dc' },
          { label: 'Rack 4 (sample)', href: '#rack' },
        ]}
        current="host-sample-01"
      />,
    );
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(within(nav).getByText('host-sample-01')).toHaveAttribute('aria-current', 'page');
    expect(within(nav).queryByRole('link', { name: 'Assets' })).not.toBeInTheDocument();
    await userEvent.click(within(nav).getByRole('button', { name: 'Show 2 more levels' }));
    expect(screen.getByRole('menuitem', { name: 'Assets' })).toHaveAttribute('href', '#assets');
    await expectNoAxeViolations(container);
  });
});

describe('CMP-013 Pagination', () => {
  it('shows the range, moves between pages and announces the change', async () => {
    function Demo() {
      const [state, setState] = useState({ page: 1, size: 25 });
      return <Pagination totalItems={240} page={state.page} pageSize={state.size} pageSizes={[10, 25, 50]} itemName="alerts" onChange={(page, size) => setState({ page, size })} />;
    }
    const { container } = render(<Demo />);
    expect(screen.getByText('1 to 25 of 240 alerts')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(screen.getByText('26 to 50 of 240 alerts')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Page 2 of 10, alerts 26 to 50');
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Items per page' }), '50');
    expect(screen.getByText('1 to 50 of 240 alerts')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});
