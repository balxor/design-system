import { useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  preview_AILabel as AILabel,
  preview_Button as Button,
  preview_CommandPalette as CommandPalette,
  preview_Content as Content,
  preview_ContentSwitcher as ContentSwitcher,
  preview_DataTable as DataTable,
  preview_Header as Header,
  preview_InlineLoading as InlineLoading,
  preview_InlineNotification as InlineNotification,
  preview_KeyFigure as KeyFigure,
  preview_ProgressBar as ProgressBar,
  preview_Search as Search,
  preview_Select as Select,
  preview_SeverityIndicator as SeverityIndicator,
  preview_SideNav as SideNav,
  preview_StatusIndicator as StatusIndicator,
  preview_Tag as Tag,
  preview_TextInput as TextInput,
  preview_Tile as Tile,
  type Command,
} from './index';
import { expectNoAxeViolations } from './test-utils';

describe('CMP-002 Button', () => {
  it('runs its action with Enter and Space', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Create contract</Button>);
    const button = screen.getByRole('button', { name: 'Create contract' });
    button.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('gives an icon-only button its label as accessible name', async () => {
    const { container } = render(<Button kind="ghost" hideLabel icon={() => <svg />}>Export list</Button>);
    expect(screen.getByRole('button', { name: 'Export list' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('blocks presses and reports status while loading', async () => {
    const onClick = vi.fn();
    render(<Button loading loadingText="Saving" onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole('status')).toHaveTextContent('Saving');
  });

  it('has no accessibility violations in every kind', async () => {
    const { container } = render(
      <div>
        {(['primary', 'secondary', 'tertiary', 'ghost', 'danger'] as const).map((k) => (
          <Button key={k} kind={k}>{`Action ${k}`}</Button>
        ))}
        <Button disabled>Disabled action</Button>
      </div>,
    );
    await expectNoAxeViolations(container);
  });
});

describe('CMP-004 Text input', () => {
  it('links helper and error text and marks the field invalid', async () => {
    const { container } = render(<TextInput label="End date" helperText="Day, month, year" invalid invalidText="Enter a date after 1 January 2026" />);
    const input = screen.getByLabelText('End date');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Day, month, year Enter a date after 1 January 2026');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a date after');
    await expectNoAxeViolations(container);
  });
});

describe('CMP-005 Select', () => {
  it('uses a native select with a label', async () => {
    const { container } = render(
      <Select label="View">
        <option>My contracts</option>
      </Select>,
    );
    expect(screen.getByRole('combobox', { name: 'View' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-009 Search', () => {
  it('clears with Esc and with the clear button', async () => {
    const onChange = vi.fn();
    const { container } = render(<Search label="Search contracts" onChange={onChange} />);
    const field = screen.getByRole('searchbox', { name: 'Search contracts' });
    await userEvent.type(field, 'lease');
    expect(field).toHaveValue('lease');
    await userEvent.keyboard('{Escape}');
    expect(field).toHaveValue('');
    await userEvent.type(field, 'nda');
    await userEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(field).toHaveValue('');
    expect(screen.getByRole('search')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-011 Content switcher', () => {
  function Switcher() {
    const [v, setV] = useState<'a' | 'b' | 'c'>('a');
    return (
      <ContentSwitcher
        label="Agent level"
        value={v}
        onChange={setV}
        options={[
          { value: 'a', label: 'Suggest' },
          { value: 'b', label: 'Ask before changes' },
          { value: 'c', label: 'Act and report' },
        ]}
      />
    );
  }

  it('moves with the arrow keys and selects with Enter', async () => {
    const { container } = render(<Switcher />);
    const group = screen.getByRole('group', { name: 'Agent level' });
    const [first, second] = within(group).getAllByRole('button');
    expect(first).toHaveAttribute('aria-pressed', 'true');
    first.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(second).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(second).toHaveAttribute('aria-pressed', 'true');
    expect(first).toHaveAttribute('aria-pressed', 'false');
    await expectNoAxeViolations(container);
  });
});

describe('CMP-014 UI shell', () => {
  it('has a skip link, a named navigation and the current page', async () => {
    const { container } = render(
      <div>
        <Header productName="DTrust Contracts" />
        <SideNav label="Contracts" items={[{ label: 'Overview', href: '#overview', current: true }, { label: 'Reports', href: '#reports' }]} />
        <Content>
          <h1>Contracts overview</h1>
        </Content>
      </div>,
    );
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('navigation', { name: 'Contracts' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute('aria-current', 'page');
    await expectNoAxeViolations(container);
  });

  it('shows the brand mark before the product name, hidden from screen readers, and can turn it off', () => {
    const { container, rerender } = render(<Header productName="DTrust Security" />);
    expect(screen.getByRole('link', { name: 'DTrust Security' })).toBeInTheDocument();
    expect(container.querySelector('.dt--header__mark')).toHaveAttribute('aria-hidden', 'true');
    rerender(<Header productName="DTrust Security" brandMark={false} />);
    expect(container.querySelector('.dt--header__mark')).toBeNull();
  });
});

describe('CMP-015 Notification', () => {
  it('uses role alert for errors and runs its action', async () => {
    const onAction = vi.fn();
    const { container } = render(
      <InlineNotification kind="error" title="Contracts could not be loaded." actionLabel="Try again" onAction={onAction}>
        The contract service did not respond.
      </InlineNotification>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Contracts could not be loaded.');
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onAction).toHaveBeenCalled();
    await expectNoAxeViolations(container);
  });

  it('uses role status for other kinds, names the status icon and closes', async () => {
    const onClose = vi.fn();
    render(<InlineNotification kind="info" title="New: change summaries." onClose={onClose} />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Information' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Close notification' }));
    expect(onClose).toHaveBeenCalled();
  });
});

describe('CMP-016 Loading indicators', () => {
  it('reports inline loading and progress', async () => {
    const { container } = render(
      <div>
        <InlineLoading description="Loading invoices" />
        <ProgressBar label="Reading 5 contracts" value={2} max={3} helperText="Step 2 of 3. About 10 seconds left." />
      </div>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Loading invoices');
    const bar = screen.getByRole('progressbar', { name: 'Reading 5 contracts' });
    expect(bar).toHaveAttribute('aria-valuenow', '2');
    expect(bar).toHaveAccessibleDescription('Step 2 of 3. About 10 seconds left.');
    await expectNoAxeViolations(container);
  });
});

type Row = { id: string; name: string; due: string; value: number };
const rows: Row[] = [
  { id: '1', name: 'Lease agreement', due: '2027-01-05', value: 300 },
  { id: '2', name: 'Supply agreement', due: '2026-12-18', value: 100 },
];
const headers = [
  { key: 'name' as const, header: 'Contract', sortable: true },
  { key: 'due' as const, header: 'Due', sortable: true },
  { key: 'value' as const, header: 'Value (IDR)', align: 'end' as const, sortValue: (r: Row) => r.value },
];

describe('CMP-017 Data table', () => {
  it('sorts with header buttons and sets aria-sort on the column header', async () => {
    const { container } = render(<DataTable title="Contracts" headers={headers} rows={rows} />);
    const sortButton = screen.getByRole('button', { name: 'Due' });
    await userEvent.click(sortButton);
    const header = screen.getByRole('columnheader', { name: 'Due' });
    expect(header).toHaveAttribute('aria-sort', 'ascending');
    const firstRow = screen.getAllByRole('row')[1];
    expect(firstRow).toHaveTextContent('Supply agreement');
    expect(screen.getByRole('status')).toHaveTextContent('Sorted by Due, ascending');
    await userEvent.click(sortButton);
    expect(header).toHaveAttribute('aria-sort', 'descending');
    await expectNoAxeViolations(container);
  });

  it('marks the table busy while loading and shows the empty state', async () => {
    const { rerender, container } = render(<DataTable title="Contracts" headers={headers} rows={[]} loading />);
    expect(screen.getByRole('table')).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Loading contracts');
    rerender(<DataTable title="Contracts" headers={headers} rows={[]} emptyState={<p>No contracts need attention</p>} />);
    expect(screen.getByText('No contracts need attention')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-018 Tag and CMP-027 Status indicator', () => {
  it('names the dismiss button and removes with Delete', async () => {
    const onDismiss = vi.fn();
    const { container } = render(
      <div>
        <Tag color="blue">Legal</Tag>
        <Tag onDismiss={onDismiss}>Active</Tag>
        <StatusIndicator kind="error">Review overdue</StatusIndicator>
      </div>,
    );
    const close = screen.getByRole('button', { name: 'Remove filter: Active' });
    close.focus();
    await userEvent.keyboard('{Delete}');
    expect(onDismiss).toHaveBeenCalled();
    expect(screen.getByText('Review overdue')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-019 Tile', () => {
  it('labels its key figure', async () => {
    const { container } = render(
      <Tile title="Awaiting signature" headingLevel={2}>
        <KeyFigure label="Contracts" value="12" />
      </Tile>,
    );
    expect(screen.getByRole('heading', { name: 'Awaiting signature', level: 2 })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-025 Command palette', () => {
  const run = vi.fn();
  const commands: Command[] = [
    { id: 'create', label: 'Create supply agreement', group: 'Actions', shortcut: 'Ctrl Shift N', run },
    { id: 'a', label: 'Supply agreement (sample A)', group: 'Records', detail: 'Contract', run },
    { id: 'reports', label: 'Supplier reports', group: 'Pages', detail: 'Reports', run },
  ];

  function Harness() {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <button type="button" onClick={() => setOpen(true)}>
          Search
        </button>
        <CommandPalette open={open} onClose={() => setOpen(false)} commands={commands} />
      </div>
    );
  }

  it('filters, moves with the arrow keys, runs with Enter and returns focus', async () => {
    const { container } = render(<Harness />);
    const opener = screen.getByRole('button', { name: 'Search' });
    await userEvent.click(opener);
    const field = await screen.findByRole('combobox', { name: 'Search or run a command' });
    await vi.waitFor(() => expect(field).toHaveFocus());
    await userEvent.type(field, 'sup');
    expect(screen.getAllByRole('option')).toHaveLength(3);
    expect(screen.getByRole('status')).toHaveTextContent('3 results');
    await expectNoAxeViolations(container);
    await userEvent.keyboard('{ArrowDown}');
    expect(field).toHaveAttribute('aria-activedescendant', expect.stringContaining('-a'));
    await userEvent.keyboard('{Enter}');
    expect(run).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it('closes with Esc', async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('CMP-026 AI label', () => {
  it('has "AI" in its accessible name, opens the explanation and closes with Esc', async () => {
    const { container } = render(
      <AILabel>
        <p>Summary of 5 contracts. Sources are listed below.</p>
        <button type="button">Open settings</button>
      </AILabel>,
    );
    const button = screen.getByRole('button', { name: 'AI explanation' });
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: 'AI explanation' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
    screen.getByRole('button', { name: 'Open settings' }).focus();
    await userEvent.keyboard('{Escape}');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveFocus();
  });
});

describe('CMP-027 Status indicator, severity variant', () => {
  it('names each level in words and has no accessibility violations', async () => {
    const { container } = render(
      <div>
        {(['critical', 'high', 'medium', 'low'] as const).map((l) => (
          <SeverityIndicator key={l} level={l} />
        ))}
        <SeverityIndicator level="high">High severity</SeverityIndicator>
      </div>,
    );
    for (const name of ['Critical', 'High', 'Medium', 'Low', 'High severity']) expect(screen.getByText(name)).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});
