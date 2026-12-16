import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { SecurityOverview, type PageState } from './SecurityOverview';
import { expectNoAxeViolations } from '../../../packages/react/src/test-utils';

describe('Pilot: Security overview', () => {
  it.each<PageState>(['default', 'loading', 'empty', 'error'])('has no accessibility violations in the %s state', async (state) => {
    const { container } = render(<SecurityOverview initial={state} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Security overview' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('has one primary action (QA-003 DQ-26)', () => {
    const { container } = render(<SecurityOverview initial="default" />);
    expect(container.querySelectorAll('.dt--btn--primary')).toHaveLength(1);
  });

  it('lists the most severe alerts first and names severity in words', () => {
    render(<SecurityOverview initial="default" />);
    const table = screen.getByRole('table');
    const firstRow = within(table).getAllByRole('row')[1];
    expect(within(firstRow).getByText('Critical')).toBeInTheDocument();
  });

  it('filters by severity, shows the filter as a tag and clears it (PAT-007)', async () => {
    render(<SecurityOverview initial="default" />);
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Severity' }), 'low');
    expect(within(screen.getByRole('table')).getAllByRole('row')).toHaveLength(2);
    await userEvent.click(screen.getByRole('button', { name: 'Remove filter: Low' }));
    expect(within(screen.getByRole('table')).getAllByRole('row')).toHaveLength(7);
  });

  it('offers to clear all filters when nothing matches', async () => {
    render(<SecurityOverview initial="default" />);
    await userEvent.type(screen.getByRole('searchbox', { name: 'Search alerts' }), 'zzz');
    await userEvent.click(screen.getByRole('button', { name: 'Clear all filters' }));
    expect(screen.getByRole('searchbox', { name: 'Search alerts' })).toHaveValue('');
  });

  it('contains a host from the row menu after confirmation, and opens alert details', async () => {
    render(<SecurityOverview initial="default" />);
    await userEvent.click(screen.getByRole('button', { name: 'Actions for Credential dumping (sample rule A)' }));
    await userEvent.click(screen.getByRole('menuitem', { name: 'Contain host' }));
    await userEvent.click(within(screen.getByRole('alertdialog', { name: 'Contain this host?' })).getByRole('button', { name: 'Contain host' }));
    const row = screen.getByRole('button', { name: 'Credential dumping (sample rule A)' }).closest('tr')!;
    expect(within(row).getByText('Contained')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Credential dumping (sample rule A)' }));
    expect(screen.getByRole('dialog', { name: 'Credential dumping (sample rule A)' })).toBeInTheDocument();
  });

  it('creates an incident in three steps and reviews it before creating (PAT-006)', async () => {
    render(<SecurityOverview initial="default" />);
    await userEvent.click(screen.getByRole('button', { name: 'Create incident' }));
    const panel = screen.getByRole('dialog', { name: 'Create incident' });
    await userEvent.click(within(panel).getByRole('button', { name: 'Next' }));
    expect(within(panel).getByText('Enter a title.')).toBeInTheDocument();
    await userEvent.type(within(panel).getByRole('textbox', { name: /Title/ }), 'Credential theft on host-sample-01');
    await userEvent.type(within(panel).getByRole('combobox', { name: 'Assignee' }), 'makassar{Enter}');
    await userEvent.type(within(panel).getByRole('combobox', { name: 'Affected hosts' }), '10.0.0.14{Enter}');
    await userEvent.click(within(panel).getByRole('button', { name: 'Next' }));
    await userEvent.click(within(panel).getByRole('button', { name: 'Next' }));
    expect(within(panel).getByText('Credential theft on host-sample-01')).toBeInTheDocument();
    expect(within(panel).getByText('Analyst Sample 03')).toBeInTheDocument();
    expect(within(panel).getByText('host-sample-04')).toBeInTheDocument();
    await expectNoAxeViolations(document.body);
    await userEvent.click(within(panel).getByRole('button', { name: 'Create incident' }));
    expect(screen.getByText('Incident created.')).toBeInTheDocument();
  });

  it('filters the alerts by a host chosen in the asset tree', async () => {
    render(<SecurityOverview initial="default" />);
    await userEvent.click(within(screen.getByRole('tree', { name: 'Monitored assets' })).getByText('host-sample-03'));
    expect(screen.getByRole('searchbox', { name: 'Search alerts' })).toHaveValue('host-sample-03');
    expect(within(screen.getByRole('table')).getAllByRole('row')).toHaveLength(2);
  });

  it('sets the period of the page with the time range picker', async () => {
    render(<SecurityOverview initial="default" />);
    await userEvent.click(screen.getByRole('button', { name: 'Time range: Last 24 hours, Asia/Jakarta' }));
    await userEvent.click(screen.getByRole('button', { name: 'Last 7 days' }));
    expect(screen.getByText(/Alerts per 2 hours, last 7 days, sample data/)).toBeInTheDocument();
  });

  it('rearranges the analytics widgets in layout editing', async () => {
    render(<SecurityOverview />);
    await userEvent.click(screen.getByRole('button', { name: 'Edit layout' }));
    screen.getByRole('button', { name: 'Move Alert trend' }).focus();
    await userEvent.keyboard(' {ArrowRight} ');
    const widgets = within(screen.getByRole('list', { name: 'Analytics widgets' })).getAllByRole('heading', { level: 3 });
    expect(widgets[0]).toHaveTextContent('Most alerts come from endpoint agents');
    await userEvent.click(screen.getByRole('button', { name: 'Done editing' }));
    expect(screen.queryByRole('button', { name: 'Move Alert trend' })).not.toBeInTheDocument();
  });

  it('filters the alerts with a hunt query and shows it as a filter tag', async () => {
    render(<SecurityOverview initial="default" />);
    const editor = screen.getByRole('textbox', { name: 'Hunt query' });
    await userEvent.type(editor, 'severity:critical AND NOT status:Contained{Escape}{Enter}');
    const table = screen.getByRole('table', { name: /Open alerts/ });
    expect(within(table).getAllByRole('row')).toHaveLength(2);
    expect(within(table).getByText('Credential dumping (sample rule A)')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Remove filter: Query: severity:critical AND NOT status:Contained' }));
    expect(within(table).getAllByRole('row').length).toBeGreaterThan(2);
  });

  it('shows the host logs of an alert in its details', async () => {
    render(<SecurityOverview initial="default" />);
    await userEvent.click(screen.getByRole('button', { name: 'Credential dumping (sample rule A)' }));
    await userEvent.click(screen.getByRole('tab', { name: 'Host logs' }));
    const grid = screen.getByRole('grid', { name: 'Logs of host-sample-01' });
    expect(grid).toHaveAttribute('aria-rowcount', '60');
    expect(within(grid).getAllByText('Error').length).toBeGreaterThan(0);
  });
});
