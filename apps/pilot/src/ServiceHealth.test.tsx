import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ServiceHealth } from './ServiceHealth';
import { expectNoAxeViolations } from '../../../packages/react/src/test-utils';

describe('Pilot: Service health', () => {
  it('has one page heading and no accessibility violations', async () => {
    const { container } = render(<ServiceHealth />);
    expect(screen.getByRole('heading', { level: 1, name: 'Service health' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('shows the slowest trace of the selected service and the details of a span', async () => {
    render(<ServiceHealth />);
    await userEvent.click(await screen.findByRole('button', { name: /^web-sample\. Service/ }));
    expect(screen.getByRole('heading', { name: 'Slowest trace through web-sample' })).toBeInTheDocument();
    const tree = screen.getByRole('treegrid', { name: 'Trace of POST /api/checkout' });
    await userEvent.click(within(tree).getByText('INSERT orders'));
    const details = screen.getByRole('region', { name: 'Span details' });
    expect(within(details).getByText('orders-db')).toBeInTheDocument();
    expect(within(details).getByText('32 ms')).toBeInTheDocument();
  });

  it('shows the network path with the busy link', async () => {
    render(<ServiceHealth />);
    expect(await screen.findByRole('group', { name: 'The link to host-sample-03 is almost full' })).toBeInTheDocument();
    expect(screen.getByText('93% used')).toBeInTheDocument();
  });

  it('shows the availability of each service against its target', () => {
    render(<ServiceHealth />);
    expect(screen.getByRole('img', { name: 'payments-sample' })).toHaveAccessibleDescription(/99\.12% uptime, last 30 days, target 99\.9%/);
    expect(screen.getAllByText('Below target 99.9%')).toHaveLength(2);
  });

  it('lists the hosts with the busiest first and pages them', () => {
    render(<ServiceHealth />);
    const table = screen.getByRole('table', { name: 'Hosts' });
    expect(within(table).getAllByRole('row')[1]).toHaveTextContent('host-sample-03');
    expect(screen.getByText('1 to 10 of 14 hosts')).toBeInTheDocument();
  });

  it('changes host status with the threshold and confirms maintenance in a toast', async () => {
    render(<ServiceHealth />);
    const table = screen.getByRole('table', { name: 'Hosts' });
    const warnings = () => within(table).queryAllByText('Warning').length;
    const before = warnings();
    fireEvent.change(screen.getByRole('slider', { name: 'CPU warning threshold' }), { target: { value: '50' } });
    expect(warnings()).toBeGreaterThan(before);
    await userEvent.type(screen.getByRole('textbox', { name: /Maintenance note/ }), 'Kernel patch');
    await userEvent.click(within(table).getByRole('checkbox', { name: 'Select host-sample-03' }));
    await userEvent.click(screen.getByRole('button', { name: 'Start maintenance' }));
    expect(within(screen.getByRole('region', { name: 'Notifications' })).getByRole('status')).toHaveTextContent('Success: Maintenance started on 1 host. Note: Kernel patch');
    expect(screen.getByRole('button', { name: 'User menu, Rina Hartono (sample)' })).toBeInTheDocument();
  });
});
