import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { preview_Banner as Banner, preview_Chart as Chart, preview_Checkbox as Checkbox, preview_CheckboxGroup as CheckboxGroup, preview_DatePicker as DatePicker, preview_Form as Form, preview_FormGroup as FormGroup, preview_NotificationPanel as NotificationPanel, preview_NumberInput as NumberInput, preview_RadioButtonGroup as RadioButtonGroup, preview_Toggle as Toggle } from './index';
import { expectNoAxeViolations } from './test-utils';

describe('CMP-006 Checkbox', () => {
  it('toggles with Space and reports the indeterminate state', async () => {
    const onChange = vi.fn();
    render(
      <CheckboxGroup legend="Status">
        <Checkbox label="Draft" onChange={onChange} />
        <Checkbox label="All regions" indeterminate />
      </CheckboxGroup>,
    );
    const draft = screen.getByRole('checkbox', { name: 'Draft' });
    draft.focus();
    await userEvent.keyboard(' ');
    expect(draft).toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(1);
    expect((screen.getByRole('checkbox', { name: 'All regions' }) as HTMLInputElement).indeterminate).toBe(true);
    expect(screen.getByRole('group', { name: 'Status' })).toBeInTheDocument();
  });

  it('stays reachable but unchanged when read-only (PAT-010)', async () => {
    render(<Checkbox label="Can export" readOnly defaultChecked />);
    const box = screen.getByRole('checkbox', { name: 'Can export' });
    await userEvent.tab();
    expect(box).toHaveFocus();
    await userEvent.keyboard(' ');
    await userEvent.click(box);
    expect(box).toBeChecked();
    expect(box).toHaveAttribute('aria-readonly', 'true');
  });

  it('links the error message and has no accessibility violations', async () => {
    const { container } = render(
      <CheckboxGroup legend="Channels" invalid invalidText="Select at least one channel">
        <Checkbox label="Email" invalid invalidText="Required" />
        <Checkbox label="SMS" disabled />
      </CheckboxGroup>,
    );
    expect(screen.getByRole('checkbox', { name: 'Email' })).toHaveAccessibleDescription('Required');
    await expectNoAxeViolations(container);
  });
});

describe('CMP-007 Radio button', () => {
  const options = [
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'yearly', label: 'Yearly' },
  ];

  it('selects with arrow keys and reports the value', async () => {
    const onChange = vi.fn();
    render(<RadioButtonGroup legend="Billing cycle" options={options} defaultValue="monthly" onChange={onChange} />);
    await userEvent.tab();
    expect(screen.getByRole('radio', { name: 'Monthly' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: 'Quarterly' })).toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith('quarterly');
  });

  it('keeps its value when read-only (PAT-010)', async () => {
    render(<RadioButtonGroup legend="Region" options={options} defaultValue="yearly" readOnly />);
    await userEvent.click(screen.getByRole('radio', { name: 'Monthly' }));
    expect(screen.getByRole('radio', { name: 'Yearly' })).toBeChecked();
    expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-readonly', 'true');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <RadioButtonGroup legend="Format" orientation="horizontal" options={options} defaultValue="monthly" helperText="Applies to new reports" />
        <RadioButtonGroup legend="Renewal" options={options} invalid invalidText="Choose a cycle" />
        <RadioButtonGroup legend="Disabled" options={options} disabled />
      </div>,
    );
    await expectNoAxeViolations(container);
  });
});

describe('CMP-008 Toggle', () => {
  it('switches with Space and Enter and names the setting', async () => {
    const onChange = vi.fn();
    render(<Toggle label="Email alerts" onChange={onChange} />);
    const toggle = screen.getByRole('switch', { name: 'Email alerts' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    toggle.focus();
    await userEvent.keyboard(' ');
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    await userEvent.keyboard('{Enter}');
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('does not switch when read-only or disabled', async () => {
    render(
      <div>
        <Toggle label="Audit log" readOnly defaultChecked />
        <Toggle label="Export" disabled />
      </div>,
    );
    await userEvent.click(screen.getByRole('switch', { name: 'Audit log' }));
    expect(screen.getByRole('switch', { name: 'Audit log' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('switch', { name: 'Export' })).toBeDisabled();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Toggle label="Email alerts" defaultChecked />
        <Toggle label="Compact rows" size="sm" />
      </div>,
    );
    await expectNoAxeViolations(container);
  });
});

describe('CMP-036 Chart', () => {
  const props = {
    type: 'line' as const,
    title: 'Critical alerts peaked at 08:00',
    summary: 'Critical alerts rose to 6 at 08:00.',
    categories: ['06:00', '08:00', '10:00'],
    series: [
      { name: 'Critical', values: [3, 6, null] },
      { name: 'High', values: [4, 5, 5] },
    ],
  };

  it('describes itself and moves through the data with the arrow keys', async () => {
    render(<Chart {...props} />);
    const plot = screen.getByRole('img', { name: 'Critical alerts peaked at 08:00' });
    expect(plot).toHaveAccessibleDescription('Critical alerts rose to 6 at 08:00.');
    plot.focus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByText('08:00: Critical 6, High 5')).toBeInTheDocument();
    await userEvent.keyboard('{End}');
    expect(screen.getByText('10:00: Critical no data, High 5')).toBeInTheDocument();
  });

  it('shows its data as a table (FND-008)', async () => {
    render(<Chart {...props} />);
    await userEvent.click(screen.getByRole('button', { name: 'View as table' }));
    expect(screen.getByRole('columnheader', { name: 'Critical' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'No data' })).toBeInTheDocument();
  });

  it('shows one series when its legend item is selected, and all again on the second press', async () => {
    const { container } = render(<Chart {...props} />);
    const high = screen.getByRole('button', { name: 'High' });
    await userEvent.click(high);
    expect(high).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelectorAll('.dt--chart__plot circle')).toHaveLength(3);
    await userEvent.click(high);
    expect(container.querySelectorAll('.dt--chart__plot circle')).toHaveLength(5);
  });

  it('has no accessibility violations as a line and as a bar chart', async () => {
    const { container } = render(
      <div>
        <Chart {...props} />
        <Chart {...props} type="bar" title="Alerts by type" series={[{ name: 'Open alerts', values: [1, 2, 3] }]} />
      </div>,
    );
    await expectNoAxeViolations(container);
  });
  it('adds the total to stacked charts and names events at a point', async () => {
    render(<Chart {...props} type="stacked-area" annotations={[{ index: 1, label: 'Deploy 4.2.0' }]} thresholds={[{ value: 10, label: 'Limit 10' }]} />);
    const plot = screen.getByRole('img', { name: 'Critical alerts peaked at 08:00' });
    expect(plot).toHaveAttribute('aria-roledescription', 'stacked area chart');
    expect(screen.getByText('Limit 10')).toBeInTheDocument();
    plot.focus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByText('08:00: Critical 6, High 5, total 11. Deploy 4.2.0')).toBeInTheDocument();
  });

  it('selects a span with Shift and the arrow keys and zooms with Enter', async () => {
    const onZoom = vi.fn();
    render(<Chart {...props} onZoom={onZoom} />);
    screen.getByRole('img', { name: 'Critical alerts peaked at 08:00' }).focus();
    await userEvent.keyboard('{ArrowRight}{Shift>}{ArrowRight}{ArrowRight}{/Shift}{Enter}');
    expect(onZoom).toHaveBeenCalledWith(0, 2);
  });

  it('follows a shared active point', () => {
    render(<Chart {...props} activeIndex={0} onActiveChange={() => {}} />);
    expect(screen.getByText('06:00: Critical 3, High 4')).toBeInTheDocument();
  });
});

describe('CMP-029 Number input', () => {
  it('steps with the arrow keys and Page keys within the limits', async () => {
    const onChange = vi.fn();
    render(<NumberInput label="Retention (days)" defaultValue={30} min={1} max={365} onChange={onChange} />);
    const input = screen.getByRole('spinbutton', { name: 'Retention (days)' });
    input.focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(input).toHaveValue('31');
    await userEvent.keyboard('{PageDown}');
    expect(input).toHaveValue('21');
    await userEvent.keyboard('{End}');
    expect(input).toHaveValue('365');
    expect(screen.getByRole('button', { name: 'Increase Retention (days)' })).toBeDisabled();
    expect(onChange).toHaveBeenLastCalledWith(365);
  });

  it('checks the value when the field loses focus (PAT-006)', async () => {
    render(<NumberInput label="Port" min={1} max={65535} />);
    const input = screen.getByRole('spinbutton', { name: 'Port' });
    await userEvent.type(input, '70000');
    await userEvent.tab();
    expect(input).toHaveAccessibleDescription('Enter a number from 1 to 65535');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('keeps its value when read-only and has no accessibility violations', async () => {
    const { container } = render(<NumberInput label="Seats" defaultValue={5} readOnly helperText="Set by your plan" />);
    const input = screen.getByRole('spinbutton', { name: 'Seats' });
    input.focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(input).toHaveValue('5');
    await expectNoAxeViolations(container);
  });
});

describe('CMP-028 Date picker', () => {
  it('picks a date from the calendar with the keyboard and returns focus', async () => {
    const onChange = vi.fn();
    render(<DatePicker label="Due date" today="2026-12-15" onChange={onChange} />);
    const trigger = screen.getByRole('button', { name: 'Choose due date' });
    await userEvent.click(trigger);
    expect(screen.getByRole('dialog', { name: 'Choose due date' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tuesday, 15 December 2026, today' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenLastCalledWith('2026-12-23', undefined);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(screen.getByRole('textbox', { name: 'Due date' })).toHaveValue('2026-12-23');
  });

  it('accepts typed dates and rejects dates outside the range', async () => {
    render(<DatePicker label="Report date" min="2027-01-01" max="2027-12-31" today="2026-12-15" />);
    const input = screen.getByRole('textbox', { name: 'Report date' });
    await userEvent.type(input, '2026-06-01');
    await userEvent.tab();
    expect(input).toHaveAccessibleDescription('Enter a date from 2027-01-01 to 2027-12-31');
  });

  it('selects a range and checks that the end is not before the start', async () => {
    const onChange = vi.fn();
    render(<DatePicker variant="range" label="Reporting period" today="2026-12-15" onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Choose reporting period' }));
    await userEvent.click(screen.getByRole('button', { name: /^Thursday, 10 December 2026/ }));
    await userEvent.click(screen.getByRole('button', { name: /^Monday, 14 December 2026/ }));
    expect(onChange).toHaveBeenLastCalledWith('2026-12-10', '2026-12-14');
    const end = screen.getByRole('textbox', { name: 'End date' });
    await userEvent.clear(end);
    await userEvent.type(end, '2026-12-01');
    await userEvent.tab();
    expect(end).toHaveAccessibleDescription('The end date must be on or after the start date');
  });

  it('has no accessibility violations with the calendar open', async () => {
    const { container } = render(<DatePicker label="Due date" today="2026-12-15" defaultValue="2026-12-18" />);
    await userEvent.click(screen.getByRole('button', { name: 'Choose due date' }));
    await expectNoAxeViolations(container);
  });
});

describe('CMP-030 Form', () => {
  it('shows an error summary that takes focus and links to the fields', async () => {
    const { rerender } = render(
      <Form title="Create incident" actions={<button type="submit">Create</button>}>
        <FormGroup legend="Details">
          <label htmlFor="name">Incident name</label>
          <input id="name" />
        </FormGroup>
      </Form>,
    );
    rerender(
      <Form title="Create incident" errors={[{ fieldId: 'name', message: 'Enter an incident name' }]} actions={<button type="submit">Create</button>}>
        <FormGroup legend="Details">
          <label htmlFor="name">Incident name</label>
          <input id="name" />
        </FormGroup>
      </Form>,
    );
    expect(screen.getByText('Fix 1 field to continue').closest('.dt--form__summary')).toHaveFocus();
    await userEvent.click(screen.getByRole('link', { name: 'Enter an incident name' }));
    expect(screen.getByRole('textbox', { name: 'Incident name' })).toHaveFocus();
  });

  it('submits with Enter, blocks a second submit while submitting, and has no accessibility violations', async () => {
    const onSubmit = vi.fn();
    const { container, rerender } = render(
      <Form title="Create incident" onSubmit={onSubmit} actions={<button type="submit">Create</button>}>
        <label htmlFor="n2">Incident name</label>
        <input id="n2" />
      </Form>,
    );
    await userEvent.type(screen.getByRole('textbox', { name: 'Incident name' }), 'Sample{Enter}');
    expect(onSubmit).toHaveBeenCalledTimes(1);
    rerender(
      <Form title="Create incident" submitting onSubmit={onSubmit} actions={<button type="submit">Create</button>}>
        <label htmlFor="n2">Incident name</label>
        <input id="n2" />
      </Form>,
    );
    expect(screen.getByRole('textbox', { name: 'Incident name' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Create' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    await expectNoAxeViolations(container);
  });
});

describe('CMP-015 Banner', () => {
  it('announces the message and closes', async () => {
    const onClose = vi.fn();
    const { container } = render(
      <Banner kind="info" title="Scheduled maintenance." onClose={onClose}>
        Saturday 19 December, 22:00 to 23:00.
      </Banner>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Scheduled maintenance. Saturday 19 December, 22:00 to 23:00.');
    await userEvent.click(screen.getByRole('button', { name: 'Close banner' }));
    expect(onClose).toHaveBeenCalled();
    await expectNoAxeViolations(container);
  });

  it('uses an alert for an outage', () => {
    render(<Banner kind="error" title="Alert ingestion is down." />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});

describe('CMP-037 Notification panel', () => {
  const items = [
    { id: '1', title: 'Critical alert on host-sample-01', time: '5 min ago', kind: 'error' as const, unread: true },
    { id: '2', title: 'Weekly report ready', time: 'Yesterday', kind: 'success' as const },
  ];

  it('names the unread count, opens with focus, closes with Escape and returns focus', async () => {
    render(<NotificationPanel items={items} />);
    const bell = screen.getByRole('button', { name: 'Notifications, 1 unread' });
    await userEvent.click(bell);
    expect(bell).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('dialog', { name: 'Notifications' })).toHaveFocus();
    expect(screen.getByRole('button', { name: /Unread:\s?Critical alert on host-sample-01/ })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(bell).toHaveFocus();
  });

  it('opens an item and marks all as read', async () => {
    const onSelect = vi.fn();
    const onMarkAllRead = vi.fn();
    render(<NotificationPanel items={items} onSelect={onSelect} onMarkAllRead={onMarkAllRead} />);
    await userEvent.click(screen.getByRole('button', { name: /Notifications/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Mark all as read' }));
    expect(onMarkAllRead).toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: /Weekly report ready/ }));
    expect(onSelect).toHaveBeenCalledWith(items[1]);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes on a click outside and has no accessibility violations when open', async () => {
    const { container } = render(
      <div>
        <p>Outside</p>
        <NotificationPanel items={items} viewAllHref="#all" />
      </div>,
    );
    await userEvent.click(screen.getByRole('button', { name: /Notifications/ }));
    await expectNoAxeViolations(container);
    await userEvent.click(screen.getByText('Outside'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
