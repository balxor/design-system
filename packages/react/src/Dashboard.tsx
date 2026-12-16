import { CircleX, GripVertical, Maximize2, RefreshCw, TriangleAlert } from '@dtrust/icons';
import { useRef, useState, type DragEvent, type KeyboardEvent, type ReactNode } from 'react';
import { Button } from './Button';
import { SkeletonText } from './Loading';
import { Modal, OverflowMenu, type MenuItem } from './Overlay';
import { cx, useDtId } from './util';

// CMP-043 Dashboard grid and CMP-044 Widget. Dashboards follow the dashboard landing template (PAT-001) and FND-008.

export type WidgetWidth = 3 | 4 | 6 | 8 | 12;
export type WidgetHeight = 1 | 2 | 3;

export interface DashboardItem {
  id: string;
  /** Names the widget in move and resize announcements. */
  title: string;
  /** Columns out of 12 on wide screens. Medium screens use half or full width; small screens use full width. */
  width?: WidgetWidth;
  /** Rows of the grid. */
  height?: WidgetHeight;
}

const WIDTHS: WidgetWidth[] = [3, 4, 6, 8, 12];

export interface DashboardGridProps {
  /** Names the dashboard for assistive technology, such as "Security overview widgets". */
  label: string;
  items: DashboardItem[];
  renderItem: (item: DashboardItem) => ReactNode;
  /** Shows the move handle and the layout menu on every widget. */
  editing?: boolean;
  onLayoutChange?: (items: DashboardItem[]) => void;
  /** Lets the user remove widgets while editing. */
  onRemove?: (id: string) => void;
}

export function DashboardGrid({ label, items, renderItem, editing = false, onLayoutChange, onRemove }: DashboardGridProps) {
  const id = useDtId('dashboard');
  const [grabbed, setGrabbed] = useState<{ id: string; from: number } | null>(null);
  const [message, setMessage] = useState('');
  const dragId = useRef<string | null>(null);
  const handles = useRef(new Map<string, HTMLButtonElement>());

  const move = (itemId: string, to: number, announce = true) => {
    const from = items.findIndex((i) => i.id === itemId);
    if (from < 0 || to < 0 || to >= items.length || to === from) return;
    const next = [...items];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onLayoutChange?.(next);
    if (announce) setMessage(`${item.title}, position ${to + 1} of ${items.length}.`);
    requestFocus(itemId);
  };
  const pending = useRef<string | null>(null);
  const requestFocus = (itemId: string) => {
    pending.current = itemId;
    queueMicrotask(() => {
      if (pending.current) handles.current.get(pending.current)?.focus();
      pending.current = null;
    });
  };
  const resize = (itemId: string, step: 1 | -1) => {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;
    const at = WIDTHS.indexOf(item.width ?? 4);
    const width = WIDTHS[Math.min(WIDTHS.length - 1, Math.max(0, at + step))];
    if (width === (item.width ?? 4)) return;
    onLayoutChange?.(items.map((i) => (i.id === itemId ? { ...i, width } : i)));
    setMessage(`${item.title}, ${width} of 12 columns wide.`);
  };

  const onHandleKey = (e: KeyboardEvent, item: DashboardItem, index: number) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (grabbed) {
        setGrabbed(null);
        setMessage(`${item.title} dropped at position ${index + 1} of ${items.length}.`);
      } else {
        setGrabbed({ id: item.id, from: index });
        setMessage(`${item.title} picked up, position ${index + 1} of ${items.length}. Use the arrow keys to move it, Space to drop it, Escape to cancel.`);
      }
      return;
    }
    if (!grabbed) return;
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
    if (step) {
      e.preventDefault();
      move(item.id, index + step);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      move(item.id, grabbed.from, false);
      setGrabbed(null);
      setMessage(`Move canceled. ${item.title} is back at position ${grabbed.from + 1} of ${items.length}.`);
    }
  };

  const onDrop = (e: DragEvent, index: number) => {
    e.preventDefault();
    if (dragId.current) move(dragId.current, index);
    dragId.current = null;
  };

  return (
    <div className={cx('dt--dashboard', editing && 'dt--dashboard--editing')}>
      <p id={`${id}-help`} className="dt--visually-hidden">
        Press Space on a move handle to pick up a widget, the arrow keys to move it, and Space to drop it.
      </p>
      <ul className="dt--dashboard__grid" aria-label={label}>
        {items.map((item, index) => (
          <li
            key={item.id}
            className={cx(
              'dt--dashboard__item',
              `dt--dashboard__item--w${item.width ?? 4}`,
              `dt--dashboard__item--h${item.height ?? 1}`,
              grabbed?.id === item.id && 'dt--dashboard__item--grabbed',
            )}
            onDragOver={editing ? (e) => e.preventDefault() : undefined}
            onDrop={editing ? (e) => onDrop(e, index) : undefined}
          >
            {editing && (
              <div className="dt--dashboard__edit-bar">
                <button
                  ref={(el) => {
                    if (el) handles.current.set(item.id, el);
                    else handles.current.delete(item.id);
                  }}
                  type="button"
                  className="dt--dashboard__handle"
                  aria-label={`Move ${item.title}`}
                  aria-describedby={`${id}-help`}
                  aria-pressed={grabbed?.id === item.id}
                  draggable
                  onDragStart={(e) => {
                    dragId.current = item.id;
                    e.dataTransfer.effectAllowed = 'move';
                  }}
                  onKeyDown={(e) => onHandleKey(e, item, index)}
                  onBlur={() => grabbed?.id === item.id && setGrabbed(null)}
                >
                  <GripVertical size={16} aria-hidden />
                </button>
                <span className="dt--dashboard__edit-title">{item.title}</span>
                <OverflowMenu
                  label={`Layout options for ${item.title}`}
                  size="sm"
                  items={[
                    { label: 'Move earlier', onSelect: () => move(item.id, index - 1), disabled: index === 0 },
                    { label: 'Move later', onSelect: () => move(item.id, index + 1), disabled: index === items.length - 1 },
                    { label: 'Make wider', onSelect: () => resize(item.id, 1), disabled: (item.width ?? 4) === 12, divider: true },
                    { label: 'Make narrower', onSelect: () => resize(item.id, -1), disabled: (item.width ?? 4) === 3 },
                    ...(onRemove ? [{ label: 'Remove widget', danger: true, divider: true, onSelect: () => onRemove(item.id) } satisfies MenuItem] : []),
                  ]}
                />
              </div>
            )}
            {renderItem(item)}
          </li>
        ))}
      </ul>
      <div className="dt--visually-hidden" aria-live="assertive">
        {message}
      </div>
    </div>
  );
}

export type WidgetStatus = 'ready' | 'loading' | 'error' | 'empty';

export interface WidgetProps {
  title: string;
  /** Unit, time range or source, when the title does not give them. */
  subtitle?: string;
  headingLevel?: 2 | 3 | 4;
  status?: WidgetStatus;
  /** Says what failed and what the user can do. */
  errorText?: string;
  onRetry?: () => void;
  /** Says why there is no data and how to get some. */
  emptyText?: string;
  /** When the data was last updated, such as "Updated 10:42". */
  updatedText?: string;
  /** The data is older than the product's refresh interval. */
  stale?: boolean;
  onRefresh?: () => void;
  /** More actions, such as "View details" or "Download data". */
  actions?: MenuItem[];
  /** Opens the widget in a large dialog. */
  expandable?: boolean;
  children?: ReactNode;
  className?: string;
}

export function Widget({
  title,
  subtitle,
  headingLevel = 3,
  status = 'ready',
  errorText = 'The data could not be loaded.',
  onRetry,
  emptyText = 'No data for this time range.',
  updatedText,
  stale = false,
  onRefresh,
  actions,
  expandable = false,
  children,
  className,
}: WidgetProps) {
  const id = useDtId('widget');
  const [expanded, setExpanded] = useState(false);
  const H = `h${headingLevel}` as const;
  const body =
    status === 'loading' ? (
      <SkeletonText lines={4} />
    ) : status === 'error' ? (
      <div className="dt--widget__message" role="alert">
        <CircleX size={16} aria-hidden className="dt--widget__message-icon" />
        <span>{errorText}</span>
        {onRetry && (
          <Button kind="ghost" size="sm" onClick={onRetry}>
            Try again
          </Button>
        )}
      </div>
    ) : status === 'empty' ? (
      <p className="dt--widget__message">{emptyText}</p>
    ) : (
      children
    );
  return (
    <section className={cx('dt--widget', className)} aria-labelledby={`${id}-title`} aria-busy={status === 'loading' || undefined}>
      <header className="dt--widget__header">
        <div className="dt--widget__heading">
          <H id={`${id}-title`} className="dt--widget__title">
            {title}
          </H>
          {subtitle && <p className="dt--widget__subtitle">{subtitle}</p>}
        </div>
        <div className="dt--widget__actions">
          {onRefresh && (
            <button type="button" className="dt--widget__icon-button" aria-label={`Refresh ${title}`} onClick={onRefresh} disabled={status === 'loading'}>
              <RefreshCw size={16} aria-hidden />
            </button>
          )}
          {expandable && (
            <button type="button" className="dt--widget__icon-button" aria-label={`Expand ${title}`} onClick={() => setExpanded(true)}>
              <Maximize2 size={16} aria-hidden />
            </button>
          )}
          {actions && actions.length > 0 && <OverflowMenu label={`More actions for ${title}`} items={actions} size="sm" />}
        </div>
      </header>
      <div className="dt--widget__body">{body}</div>
      {(updatedText || stale) && (
        <footer className={cx('dt--widget__footer', stale && 'dt--widget__footer--stale')}>
          {stale && <TriangleAlert size={16} aria-hidden />}
          {stale ? `${updatedText ? `${updatedText}. ` : ''}The data may be out of date.` : updatedText}
        </footer>
      )}
      {expandable && (
        <Modal open={expanded} onClose={() => setExpanded(false)} title={title} label={subtitle} size="lg">
          {body}
        </Modal>
      )}
    </section>
  );
}
