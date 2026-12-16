import { useState } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { preview_Accordion as Accordion, preview_CodeSnippet as CodeSnippet, preview_FileUploader as FileUploader, preview_ProgressIndicator as ProgressIndicator, preview_PropertyList as PropertyList, preview_StructuredList as StructuredList, preview_TreeView as TreeView, type UploadFile } from './index';
import { expectNoAxeViolations } from './test-utils';

describe('CMP-024 Accordion', () => {
  it('opens and closes sections with the keyboard and has no accessibility violations', async () => {
    const { container } = render(
      <Accordion
        items={[
          { id: 'rules', title: 'Advanced settings: renewal rules', content: <p>Rules text</p> },
          { id: 'audit', title: 'Audit log', content: <p>Audit text</p>, disabled: true },
        ]}
      />,
    );
    const button = screen.getByRole('button', { name: 'Advanced settings: renewal rules' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Rules text')).not.toBeVisible();
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: 'Advanced settings: renewal rules' })).toHaveTextContent('Rules text');
    expect(screen.getByRole('button', { name: 'Audit log' })).toBeDisabled();
    await expectNoAxeViolations(container);
    await userEvent.keyboard(' ');
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('CMP-032 Progress indicator', () => {
  it('names the state of each step, marks the current step and lets the user go back', async () => {
    const onSelect = vi.fn();
    const { container } = render(<ProgressIndicator label="Create incident steps" current={1} onSelect={onSelect} steps={[{ label: 'Details' }, { label: 'Evidence' }, { label: 'Review' }]} />);
    const list = screen.getByRole('list', { name: 'Create incident steps' });
    const items = within(list).getAllByRole('listitem');
    expect(items[1]).toHaveAttribute('aria-current', 'step');
    expect(items[2]).toHaveTextContent('Review, not started');
    await userEvent.click(screen.getByRole('button', { name: 'Details, complete' }));
    expect(onSelect).toHaveBeenCalledWith(0);
    expect(within(items[2]).queryByRole('button')).not.toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-033 Code snippet', () => {
  it('copies the code without trailing spaces and announces it', async () => {
    const user = userEvent.setup();
    const { container } = render(<CodeSnippet label="Containment command">{'dtrust contain --host <host-name>   '}</CodeSnippet>);
    expect(screen.getByRole('region', { name: 'Containment command' })).toHaveAttribute('tabindex', '0');
    await user.click(screen.getByRole('button', { name: 'Copy to clipboard' }));
    expect(await navigator.clipboard.readText()).toBe('dtrust contain --host <host-name>');
    expect(screen.getByRole('status')).toHaveTextContent('Copied to clipboard');
    await expectNoAxeViolations(container);
  });

  it('shows 15 lines of a long snippet, then all of them', async () => {
    const code = Array.from({ length: 20 }, (_, i) => `line ${i + 1}`).join('\n');
    render(<CodeSnippet type="multi" label="Raw event">{code}</CodeSnippet>);
    expect(screen.getByRole('region')).not.toHaveTextContent('line 16');
    await userEvent.click(screen.getByRole('button', { name: 'Show more' }));
    expect(screen.getByRole('region')).toHaveTextContent('line 20');
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute('aria-expanded', 'true');
  });
});

describe('CMP-034 Structured list', () => {
  it('shows properties as a description list with Not set for empty values', async () => {
    const { container } = render(<PropertyList items={[{ label: 'Host', value: 'host-sample-01' }, { label: 'Owner' }]} />);
    expect(screen.getByText('Owner').closest('dl')).toBeInTheDocument();
    expect(screen.getByText('Not set')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('is a radio group with arrow keys in the selectable variant', async () => {
    function Demo() {
      const [value, setValue] = useState('a');
      return (
        <StructuredList
          label="Playbooks"
          selectable
          value={value}
          onChange={setValue}
          columns={[{ key: 'name', header: 'Playbook' }, { key: 'steps', header: 'Steps' }]}
          rows={[
            { id: 'a', name: 'Isolate host (sample)', steps: '4' },
            { id: 'b', name: 'Reset credentials (sample)', steps: '6' },
          ]}
        />
      );
    }
    const { container } = render(<Demo />);
    const first = screen.getByRole('radio', { name: 'Isolate host (sample)' });
    expect(first).toBeChecked();
    await userEvent.click(screen.getByText('Reset credentials (sample)'));
    expect(screen.getByRole('radio', { name: 'Reset credentials (sample)' })).toBeChecked();
    expect(screen.getByRole('table', { name: 'Playbooks' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-035 Tree view', () => {
  const nodes = [
    {
      id: 'dc',
      label: 'Data center (sample)',
      children: [
        { id: 'r4', label: 'Rack 4', children: [{ id: 'h1', label: 'host-sample-01' }, { id: 'h4', label: 'host-sample-04' }] },
        { id: 'r5', label: 'Rack 5', loading: true },
      ],
    },
    { id: 'cloud', label: 'Cloud (sample)', disabled: true },
  ];

  it('moves, expands, collapses and selects with the keyboard', async () => {
    const onSelect = vi.fn();
    const { container } = render(<TreeView label="Monitored assets" nodes={nodes} onSelect={onSelect} />);
    await userEvent.tab();
    const dc = screen.getByRole('treeitem', { name: 'Data center (sample)' });
    expect(dc).toHaveFocus();
    expect(dc).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{ArrowRight}');
    expect(dc).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}');
    expect(screen.getByRole('treeitem', { name: 'host-sample-01' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'h1' }));
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('treeitem', { name: 'Rack 4' })).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(screen.getByRole('treeitem', { name: 'Cloud (sample)' })).toHaveFocus();
    await userEvent.keyboard('d');
    expect(dc).toHaveFocus();
    await expectNoAxeViolations(container);
  });
});

describe('CMP-031 File uploader', () => {
  it('checks type and size before upload and names each file in its controls', async () => {
    const onAdd = vi.fn();
    const files: UploadFile[] = [
      { id: '1', name: 'evidence.json', size: 2048, status: 'uploaded' },
      { id: '2', name: 'capture.zip', size: 4096, status: 'error', error: 'capture.zip is not a JSON or log file' },
    ];
    const { container } = render(
      <FileUploader label="Evidence" description="JSON or log files, up to 5 MB" accept={['.json', '.log']} acceptName="a JSON or log file" maxSize={5 * 1024 * 1024} multiple files={files} onAdd={onAdd} onRemove={() => {}} onRetry={() => {}} />,
    );
    expect(screen.getByRole('button', { name: /Choose a file/ })).toHaveAccessibleDescription('Evidence JSON or log files, up to 5 MB');
    expect(screen.getByRole('button', { name: 'Remove capture.zip' })).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('capture.zip is not a JSON or log file');
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const good = new File(['{}'], 'alert.json', { type: 'application/json' });
    const bad = new File(['x'], 'notes.txt', { type: 'text/plain' });
    fireEvent.change(input, { target: { files: [good, bad] } });
    expect(onAdd).toHaveBeenCalledWith([good], [{ file: bad, error: 'notes.txt is not a JSON or log file' }]);
    await expectNoAxeViolations(container);
  });
});
