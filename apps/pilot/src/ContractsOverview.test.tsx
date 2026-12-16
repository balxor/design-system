import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ContractsOverview, type PageState } from './ContractsOverview';
import { expectNoAxeViolations } from '../../../packages/react/src/test-utils';

describe('Pilot: Contracts overview', () => {
  it.each<PageState>(['default', 'loading', 'empty', 'error'])('has no accessibility violations in the %s state', async (state) => {
    const { container } = render(<ContractsOverview initial={state} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Contracts overview' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('has one primary action (QA-003 DQ-26)', () => {
    const { container } = render(<ContractsOverview initial="default" />);
    expect(container.querySelectorAll('.dt--btn--primary')).toHaveLength(1);
  });

  it('shows status with text, not color alone, in the table', () => {
    render(<ContractsOverview initial="default" />);
    expect(screen.getByRole('cell', { name: 'Review overdue' })).toBeInTheDocument();
  });

  it('opens the command palette with Ctrl+K', async () => {
    render(<ContractsOverview initial="default" />);
    await userEvent.keyboard('{Control>}k{/Control}');
    expect(screen.getByRole('dialog', { name: 'Command palette' })).toBeInTheDocument();
  });

  it('filters the table with search and shows the no-match state', async () => {
    render(<ContractsOverview initial="default" />);
    await userEvent.type(screen.getByRole('searchbox', { name: 'Search contracts' }), 'zzz');
    expect(screen.getByRole('heading', { name: 'No contracts match "zzz"' })).toBeInTheDocument();
  });
});
