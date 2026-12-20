import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { DetectionRules } from './DetectionRules';
import { expectNoAxeViolations } from '../../../packages/react/src/test-utils';

describe('Pilot: Detection rules', () => {
  it('has one page heading and no accessibility violations', async () => {
    const { container } = render(<DetectionRules />);
    expect(screen.getByRole('heading', { level: 1, name: 'Detection rules' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('saves the rule only when every condition has a value, and completes the setup step', async () => {
    const user = userEvent.setup();
    render(<DetectionRules />);
    const host = within(screen.getByRole('group', { name: 'Condition 1' })).getByLabelText('Value');
    await user.clear(host);
    await user.click(screen.getByRole('button', { name: 'Save rule' }));
    expect(screen.getByText('Complete 1 condition to save the rule')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a value');
    await user.type(host, 'db-sample');
    await user.click(screen.getByRole('button', { name: 'Save rule' }));
    expect(screen.getByText('Rule saved (sample)')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Complete a detection rule, complete/ })).toBeInTheDocument();
    expect(screen.getByText('2 of 3 steps complete')).toBeInTheDocument();
  });

  it('offers the setup steps again after they are hidden', async () => {
    const user = userEvent.setup();
    render(<DetectionRules />);
    await user.click(screen.getByRole('button', { name: 'Hide Set up threat detection' }));
    expect(screen.queryByRole('heading', { name: 'Set up threat detection' })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Show setup steps' }));
    expect(screen.getByRole('heading', { name: 'Set up threat detection' })).toBeInTheDocument();
  });
});
