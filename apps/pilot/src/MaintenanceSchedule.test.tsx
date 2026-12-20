import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MaintenanceSchedule } from './MaintenanceSchedule';
import { expectNoAxeViolations } from '../../../packages/react/src/test-utils';

describe('Pilot: Maintenance schedule', () => {
  it('has one page heading and no accessibility violations', async () => {
    const { container } = render(<MaintenanceSchedule />);
    expect(screen.getByRole('heading', { level: 1, name: 'Maintenance schedule' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});
