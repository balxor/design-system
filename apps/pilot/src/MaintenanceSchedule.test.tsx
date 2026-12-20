import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { MaintenanceSchedule } from './MaintenanceSchedule';
import { expectNoAxeViolations } from '../../../packages/react/src/test-utils';

describe('Pilot: Maintenance schedule', () => {
  it('has one page heading and no accessibility violations', async () => {
    const { container } = render(<MaintenanceSchedule />);
    expect(screen.getByRole('heading', { level: 1, name: 'Maintenance schedule' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('opens a task from the calendar and changes its note in place', async () => {
    const user = userEvent.setup();
    render(<MaintenanceSchedule />);
    const calendar = within(screen.getByRole('region', { name: 'Change calendar (sample)' }));
    await user.click(calendar.getByRole('button', { name: /^Upgrade fw-sample-01/ }));
    await user.click(screen.getByRole('button', { name: /Keep fw-sample-02 active.*, edit Note/ }));
    const field = screen.getByRole('textbox', { name: 'Note' });
    await user.clear(field);
    await user.type(field, 'Done');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByRole('button', { name: 'Done, edit Note' })).toBeInTheDocument();
  });

  it('offers other ways to add a task next to the main action', async () => {
    const user = userEvent.setup();
    render(<MaintenanceSchedule />);
    await user.click(screen.getByRole('button', { name: 'More options for New task' }));
    await user.click(screen.getByRole('menuitem', { name: 'Import a plan' }));
    expect(screen.getByText('Import opened (sample)')).toBeVisible();
  });
});
