import { useEffect, useRef, useState, type ComponentType, type DragEvent, type KeyboardEvent, type ReactNode } from 'react';
import { Check, ChevronDown, ChevronRight, Circle, CircleCheck, CircleDot, Copy, Minus, OctagonAlert, Upload, X } from '@balxor/icons';
import { Button } from './Button';
import { InlineLoading } from './Loading';
import { cx, useDtId, type ControlSize } from './util';

type IconComponent = ComponentType<{ size?: number; 'aria-hidden'?: boolean; className?: string }>;

// CMP-024 Accordion

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Sections open at first. */
  defaultOpen?: string[];
  size?: ControlSize;
  /** Without side padding, inside other containers. */
  flush?: boolean;
  /** Level of the heading element that holds each button. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

export function Accordion({ items, defaultOpen = [], size = 'md', flush = false, headingLevel = 3 }: AccordionProps) {
  const id = useDtId('accordion');
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const H = `h${headingLevel}` as 'h3';
  return (
    <div className={cx('dt--accordion', flush && 'dt--accordion--flush', `dt--size-${size}`)}>
      {items.map((item) => {
        const expanded = open.includes(item.id);
        return (
          <div key={item.id} className="dt--accordion__item">
            <H className="dt--accordion__heading">
              <button
                type="button"
                id={`${id}-${item.id}`}
                className="dt--accordion__button"
                aria-expanded={expanded}
                aria-controls={`${id}-${item.id}-panel`}
                disabled={item.disabled}
                onClick={() => setOpen(expanded ? open.filter((o) => o !== item.id) : [...open, item.id])}
              >
                <span>{item.title}</span>
                <ChevronDown size={16} aria-hidden className="dt--accordion__chevron" />
              </button>
            </H>
            <div id={`${id}-${item.id}-panel`} role="region" aria-labelledby={`${id}-${item.id}`} className="dt--accordion__panel" hidden={!expanded}>
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// CMP-032 Progress indicator

export interface ProgressStep {
  label: string;
  description?: string;
  /** Leave out for steps before the current one (complete) and after it (not started). */
  state?: 'error' | 'disabled';
}

export interface ProgressIndicatorProps {
  /** Names the list, such as "Create incident steps". */
  label: string;
  steps: ProgressStep[];
  /** Index of the current step, from 0. */
  current: number;
  /** Called when the user selects a complete step to go back to it. */
  onSelect?: (index: number) => void;
  vertical?: boolean;
}

const STEP_STATE: Record<string, { icon: IconComponent; text: string }> = {
  complete: { icon: CircleCheck, text: 'complete' },
  current: { icon: CircleDot, text: 'current' },
  incomplete: { icon: Circle, text: 'not started' },
  error: { icon: OctagonAlert, text: 'has errors' },
  disabled: { icon: Circle, text: 'not available' },
};

export function ProgressIndicator({ label, steps, current, onSelect, vertical = false }: ProgressIndicatorProps) {
  return (
    <ol aria-label={label} className={cx('dt--progress-indicator', vertical && 'dt--progress-indicator--vertical')}>
      {steps.map((step, i) => {
        const state = step.state ?? (i < current ? 'complete' : i === current ? 'current' : 'incomplete');
        const { icon: Icon, text } = STEP_STATE[state];
        const selectable = onSelect && i !== current && (state === 'complete' || state === 'error');
        const body = (
          <>
            <Icon size={16} aria-hidden className="dt--progress-indicator__marker" />
            <span className="dt--progress-indicator__text">
              <span className="dt--progress-indicator__label">
                {step.label}
                <span className="dt--visually-hidden">, {text}</span>
              </span>
              {step.description && <span className="dt--progress-indicator__description">{step.description}</span>}
            </span>
          </>
        );
        return (
          <li key={step.label} className={cx('dt--progress-indicator__step', `dt--progress-indicator__step--${state}`)} aria-current={i === current ? 'step' : undefined}>
            {selectable ? (
              <button type="button" className="dt--progress-indicator__button" onClick={() => onSelect(i)}>
                {body}
              </button>
            ) : (
              <span className="dt--progress-indicator__button">{body}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

// CMP-033 Code snippet

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
}

function useCopied() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async (text: string) => {
    await copyText(text);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };
  return { copied, copy };
}

export interface CodeSnippetProps {
  /** The code. Copied as given, so it has no prompts, line numbers or trailing spaces. */
  children: string;
  type?: 'inline' | 'single' | 'multi';
  /** Names the code area, such as "Containment command". Not used for inline snippets. */
  label?: string;
  /** Lines shown before Show more, for multi line snippets. */
  maxCollapsedLines?: number;
}

export function CodeSnippet({ children, type = 'single', label = 'Code', maxCollapsedLines = 15 }: CodeSnippetProps) {
  const { copied, copy } = useCopied();
  const [expanded, setExpanded] = useState(false);
  const code = children.replace(/[ \t]+$/gm, '');
  const status = (
    <span role="status" className={cx('dt--code-snippet__copied', copied && 'dt--code-snippet__copied--visible')}>
      {copied ? 'Copied to clipboard' : ''}
    </span>
  );
  if (type === 'inline') {
    return (
      <span className="dt--code-snippet-inline">
        <button type="button" className="dt--code-snippet dt--code-snippet--inline" onClick={() => copy(code)} aria-describedby={undefined} title="Copy to clipboard">
          <code>{code}</code>
          <span className="dt--visually-hidden">, copy to clipboard</span>
        </button>
        {status}
      </span>
    );
  }
  const lines = code.split('\n');
  const long = type === 'multi' && lines.length > maxCollapsedLines;
  const shown = long && !expanded ? lines.slice(0, maxCollapsedLines).join('\n') : code;
  return (
    <div className={cx('dt--code-snippet', `dt--code-snippet--${type}`)}>
      <pre className="dt--code-snippet__area" role="region" aria-label={label} tabIndex={0}>
        <code>{shown}</code>
      </pre>
      <div className="dt--code-snippet__actions">
        <button type="button" className="dt--code-snippet__copy" aria-label="Copy to clipboard" onClick={() => copy(code)}>
          <Copy size={16} aria-hidden />
        </button>
        {status}
        {long && (
          <Button kind="ghost" size="sm" icon={ChevronDown} className={cx('dt--code-snippet__more', expanded && 'dt--code-snippet__more--expanded')} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show less' : 'Show more'}
          </Button>
        )}
      </div>
    </div>
  );
}

// CMP-034 Structured list

export interface PropertyListProps {
  /** Label and value pairs, one per row. An empty value shows "Not set". */
  items: Array<{ label: string; value?: ReactNode; code?: boolean }>;
}

/** Key and value variant: the properties of one object. */
export function PropertyList({ items }: PropertyListProps) {
  return (
    <dl className="dt--structured-list dt--structured-list--kv">
      {items.map((item) => (
        <div key={item.label} className="dt--structured-list__row">
          <dt>{item.label}</dt>
          <dd>{item.value === undefined || item.value === '' ? <span className="dt--structured-list__empty">Not set</span> : item.code ? <code className="dt--structured-list__code">{item.value}</code> : item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export interface StructuredListProps<T extends { id: string }> {
  /** Names the list. */
  label: string;
  columns: Array<{ key: keyof T & string; header: string; render?: (row: T) => ReactNode }>;
  rows: T[];
  /** Makes the rows a radio group: the user picks one item. */
  selectable?: boolean;
  value?: string;
  onChange?: (id: string) => void;
  disabledIds?: string[];
}

/** Multi column and selectable variants. */
export function StructuredList<T extends { id: string }>({ label, columns, rows, selectable = false, value, onChange, disabledIds = [] }: StructuredListProps<T>) {
  const name = useDtId('structured-list');
  return (
    <table className={cx('dt--structured-list', selectable && 'dt--structured-list--selectable')} aria-label={label}>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.key} scope="col">
              {c.header}
            </th>
          ))}
          {selectable && (
            <th scope="col">
              <span className="dt--visually-hidden">Selected</span>
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const disabled = disabledIds.includes(row.id);
          const selected = value === row.id;
          return (
            <tr key={row.id} className={cx(selected && 'dt--structured-list__row--selected', disabled && 'dt--structured-list__row--disabled')} onClick={() => selectable && !disabled && onChange?.(row.id)}>
              {columns.map((c) => (
                <td key={c.key}>{c.render ? c.render(row) : String(row[c.key] ?? 'None')}</td>
              ))}
              {selectable && (
                <td className="dt--structured-list__select">
                  <input
                    type="radio"
                    name={name}
                    className="dt--structured-list__radio"
                    aria-label={String(row[columns[0].key])}
                    checked={selected}
                    disabled={disabled}
                    onChange={() => onChange?.(row.id)}
                  />
                  {selected && <CircleCheck size={16} aria-hidden className="dt--structured-list__mark" />}
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

// CMP-035 Tree view

export interface TreeNode {
  id: string;
  label: string;
  icon?: IconComponent;
  /** Shown after the label, such as a count. */
  meta?: ReactNode;
  disabled?: boolean;
  /** Shows inline loading in place of the children. */
  loading?: boolean;
  children?: TreeNode[];
}

export interface TreeViewProps {
  /** Names the tree, such as "Monitored assets". */
  label: string;
  nodes: TreeNode[];
  selectedId?: string;
  onSelect?: (node: TreeNode) => void;
  defaultExpanded?: string[];
  /** Lets the user choose several nodes with checkboxes. Choosing a parent chooses everything below it. */
  multiple?: boolean;
  /** With `multiple`: the chosen nodes at the lowest level. A parent follows from its children. */
  selectedIds?: string[];
  onSelectedIdsChange?: (ids: string[]) => void;
}

/** The nodes at the lowest level that a choice of this node changes. A node whose children are not loaded counts as one. */
const leavesOf = (node: TreeNode): string[] => (node.disabled ? [] : node.children?.length ? node.children.flatMap(leavesOf) : [node.id]);

function visible(nodes: TreeNode[], expanded: string[], parent: string | null = null, out: Array<{ node: TreeNode; parent: string | null }> = []) {
  for (const node of nodes) {
    out.push({ node, parent });
    if (node.children && expanded.includes(node.id)) visible(node.children, expanded, node.id, out);
  }
  return out;
}

export function TreeView({ label, nodes, selectedId, onSelect, defaultExpanded = [], multiple = false, selectedIds = [], onSelectedIdsChange }: TreeViewProps) {
  const id = useDtId('tree');
  const [expanded, setExpanded] = useState<string[]>(defaultExpanded);
  const flat = visible(nodes, expanded);
  const [active, setActive] = useState<string>(selectedId ?? flat[0]?.node.id ?? '');
  const ref = useRef<HTMLUListElement>(null);
  const focus = (nid: string) => {
    setActive(nid);
    ref.current?.querySelector<HTMLElement>(`[data-node="${nid}"]`)?.focus();
  };
  const toggle = (nid: string, open: boolean) => setExpanded(open ? [...expanded, nid] : expanded.filter((e) => e !== nid));

  const chosen = new Set(selectedIds);
  const stateOf = (node: TreeNode): boolean | 'mixed' => {
    const leaves = leavesOf(node);
    if (!leaves.length) return chosen.has(node.id);
    const count = leaves.filter((l) => chosen.has(l)).length;
    return count === leaves.length ? true : count > 0 && 'mixed';
  };
  const choose = (node: TreeNode) => {
    if (node.disabled) return;
    if (!multiple) {
      onSelect?.(node);
      return;
    }
    const leaves = leavesOf(node);
    onSelectedIdsChange?.(stateOf(node) === true ? selectedIds.filter((s) => !leaves.includes(s)) : [...new Set([...selectedIds, ...leaves])]);
  };
  /** Chooses every node, or none when every node is chosen. */
  const chooseAll = () => {
    const leaves = nodes.flatMap(leavesOf);
    onSelectedIdsChange?.(leaves.every((l) => chosen.has(l)) ? selectedIds.filter((s) => !leaves.includes(s)) : [...new Set([...selectedIds, ...leaves])]);
  };

  const onKey = (e: KeyboardEvent) => {
    if (multiple && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      chooseAll();
      return;
    }
    const at = flat.findIndex((f) => f.node.id === active);
    if (at < 0) return;
    const { node, parent } = flat[at];
    const hasKids = !!node.children?.length || node.loading;
    const isOpen = expanded.includes(node.id);
    switch (e.key) {
      case 'ArrowDown':
        if (at < flat.length - 1) focus(flat[at + 1].node.id);
        break;
      case 'ArrowUp':
        if (at > 0) focus(flat[at - 1].node.id);
        break;
      case 'ArrowRight':
        if (hasKids && !isOpen) toggle(node.id, true);
        else if (isOpen && node.children?.length) focus(node.children[0].id);
        break;
      case 'ArrowLeft':
        if (hasKids && isOpen) toggle(node.id, false);
        else if (parent) focus(parent);
        break;
      case 'Home':
        focus(flat[0].node.id);
        break;
      case 'End':
        focus(flat[flat.length - 1].node.id);
        break;
      case 'Enter':
      case ' ':
        choose(node);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const order = [...flat.slice(at + 1), ...flat.slice(0, at + 1)];
          const hit = order.find((f) => f.node.label.toLowerCase().startsWith(e.key.toLowerCase()));
          if (hit) focus(hit.node.id);
          break;
        }
        return;
    }
    e.preventDefault();
  };

  const renderNodes = (list: TreeNode[], depth: number): ReactNode =>
    list.map((node) => {
      const hasKids = !!node.children?.length || node.loading;
      const isOpen = expanded.includes(node.id);
      const Icon = node.icon;
      const state = multiple && stateOf(node);
      return (
        <li
          key={node.id}
          role="treeitem"
          data-node={node.id}
          aria-expanded={hasKids ? isOpen : undefined}
          aria-selected={multiple ? undefined : selectedId === node.id}
          aria-checked={multiple ? state : undefined}
          aria-disabled={node.disabled || undefined}
          aria-labelledby={`${id}-${node.id}`}
          tabIndex={active === node.id ? 0 : -1}
          className="dt--tree__item"
          onFocus={(e) => {
            e.stopPropagation();
            setActive(node.id);
          }}
        >
          <div
            className={cx('dt--tree__row', !multiple && selectedId === node.id && 'dt--tree__row--selected', node.disabled && 'dt--tree__row--disabled')}
            style={{ paddingInlineStart: `calc(${depth} * var(--dt-spacing-05) + var(--dt-spacing-03))` }}
            onClick={(e) => {
              e.stopPropagation();
              setActive(node.id);
              if (hasKids && (e.target as HTMLElement).closest('.dt--tree__toggle')) return toggle(node.id, !isOpen);
              choose(node);
            }}
          >
            <span className="dt--tree__toggle" aria-hidden onClick={(e) => (e.stopPropagation(), hasKids && toggle(node.id, !isOpen))}>
              {hasKids && <ChevronRight size={16} className={cx('dt--tree__chevron', isOpen && 'dt--tree__chevron--open')} />}
            </span>
            {multiple && (
              <span className={cx('dt--tree__check', state && 'dt--tree__check--on')} aria-hidden>
                {state === 'mixed' ? <Minus /> : state && <Check />}
              </span>
            )}
            {Icon && <Icon size={16} aria-hidden className="dt--tree__icon" />}
            <span id={`${id}-${node.id}`} className="dt--tree__label" title={node.label}>
              {node.label}
            </span>
            {node.meta !== undefined && <span className="dt--tree__meta">{node.meta}</span>}
          </div>
          {hasKids && isOpen && (
            <ul role="group" className="dt--tree__group">
              {node.loading ? (
                <li role="none" className="dt--tree__loading" style={{ paddingInlineStart: `calc(${depth + 1} * var(--dt-spacing-05) + var(--dt-spacing-07))` }}>
                  <InlineLoading description="Loading" />
                </li>
              ) : (
                renderNodes(node.children ?? [], depth + 1)
              )}
            </ul>
          )}
        </li>
      );
    });

  return (
    <ul ref={ref} role="tree" aria-label={label} aria-multiselectable={multiple || undefined} className="dt--tree" onKeyDown={onKey}>
      {renderNodes(nodes, 0)}
    </ul>
  );
}

// CMP-031 File uploader

export interface UploadFile {
  id: string;
  name: string;
  size: number;
  status: 'uploading' | 'uploaded' | 'error';
  /** Names the file and the problem: "config.zip is not a YAML or JSON file". */
  error?: string;
}

export interface FileUploaderProps {
  label: string;
  /** States types and limit: "YAML or JSON, up to 5 MB". */
  description: string;
  /** File extensions, such as [".yaml", ".json"]. */
  accept?: string[];
  /** Plain name of the accepted types, used in errors: "a YAML or JSON file". */
  acceptName?: string;
  maxSize?: number;
  multiple?: boolean;
  variant?: 'button' | 'dropzone';
  files: UploadFile[];
  /** Receives files that passed the type and size check, and those that did not with their error. */
  onAdd: (accepted: File[], rejected: Array<{ file: File; error: string }>) => void;
  onRemove: (id: string) => void;
  onRetry?: (id: string) => void;
  disabled?: boolean;
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function FileUploader({ label, description, accept, acceptName, maxSize, multiple = false, variant = 'dropzone', files, onAdd, onRemove, onRetry, disabled = false }: FileUploaderProps) {
  const id = useDtId('file-uploader');
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const add = (list: FileList | null) => {
    if (!list) return;
    const accepted: File[] = [];
    const rejected: Array<{ file: File; error: string }> = [];
    for (const file of Array.from(list).slice(0, multiple ? undefined : 1)) {
      const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
      if (accept && !accept.includes(ext)) rejected.push({ file, error: `${file.name} is not ${acceptName ?? accept.join(' or ')}` });
      else if (maxSize && file.size > maxSize) rejected.push({ file, error: `${file.name} is larger than ${formatFileSize(maxSize)}` });
      else accepted.push(file);
    }
    onAdd(accepted, rejected);
    if (input.current) input.current.value = '';
  };
  const drop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    if (!disabled) add(e.dataTransfer.files);
  };
  return (
    <div className={cx('dt--file-uploader', disabled && 'dt--file-uploader--disabled')}>
      <p id={`${id}-label`} className="dt--file-uploader__label">
        {label}
      </p>
      <p id={`${id}-description`} className="dt--file-uploader__description">
        {description}
      </p>
      <input ref={input} id={id} type="file" className="dt--visually-hidden" tabIndex={-1} aria-hidden accept={accept?.join(',')} multiple={multiple} disabled={disabled} onChange={(e) => add(e.target.files)} />
      {variant === 'button' ? (
        <Button kind="tertiary" icon={Upload} disabled={disabled} aria-describedby={`${id}-label ${id}-description`} onClick={() => input.current?.click()}>
          Add file
        </Button>
      ) : (
        <button
          type="button"
          className={cx('dt--file-uploader__dropzone', over && 'dt--file-uploader__dropzone--over')}
          disabled={disabled}
          aria-describedby={`${id}-label ${id}-description`}
          onClick={() => input.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={drop}
        >
          <Upload size={16} aria-hidden />
          <span>
            <span className="dt--file-uploader__link">Choose a file</span> or drag and drop it here
          </span>
        </button>
      )}
      {files.length > 0 && (
        <ul className="dt--file-uploader__list" aria-label={`${label}: files`}>
          {files.map((f) => (
            <li key={f.id} className={cx('dt--file-uploader__file', f.status === 'error' && 'dt--file-uploader__file--error')}>
              <div className="dt--file-uploader__row">
                <span className="dt--file-uploader__name" title={f.name}>
                  {f.name}
                </span>
                <span className="dt--file-uploader__size">{formatFileSize(f.size)}</span>
                <span className="dt--file-uploader__status">
                  {f.status === 'uploading' && <InlineLoading description="Uploading" />}
                  {f.status === 'uploaded' && (
                    <span role="status">
                      <CircleCheck size={16} aria-hidden className="dt--file-uploader__done" />
                      <span className="dt--visually-hidden">{f.name} uploaded</span>
                    </span>
                  )}
                  {f.status === 'error' && <OctagonAlert size={16} aria-hidden className="dt--file-uploader__error-icon" />}
                </span>
                <button type="button" className="dt--file-uploader__remove" aria-label={`Remove ${f.name}`} disabled={disabled} onClick={() => onRemove(f.id)}>
                  <X size={16} aria-hidden />
                </button>
              </div>
              {f.status === 'error' && (
                <div className="dt--file-uploader__message" role="alert">
                  {f.error}
                  {onRetry && (
                    <button type="button" className="dt--file-uploader__retry" onClick={() => onRetry(f.id)}>
                      Retry {f.name}
                    </button>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
