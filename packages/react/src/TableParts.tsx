import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, Pencil, Pin } from '@balxor/icons';
import { Button } from './Button';
import { Checkbox } from './Selection';
import { cx, useDtId } from './util';

// CMP-017 Data table: the parts of the advanced variants that the user arranges and edits.

export interface CellEditor<Row> {
  type?: 'text' | 'number' | 'select';
  /** Choices of a select. */
  options?: string[];
  /** Returns an error message for a value that cannot be saved. */
  validate?: (value: string, row: Row) => string | undefined;
}

/** How the user arranged one column. The list is in column order. A saved view stores it (PAT-002). */
export interface DataTableColumnLayout {
  key: string;
  hidden?: boolean;
  pinned?: boolean;
  /** Width in pixels. */
  width?: number;
}

export const MIN_WIDTH = 64;
export const MAX_WIDTH = 960;

/** Stands for the rows that are not drawn, so the scrollbar keeps the length of the whole table. */
export function Spacer({ height, colSpan }: { height: number; colSpan: number }) {
  return (
    <tr aria-hidden className="dt--table__spacer">
      <td colSpan={colSpan} style={{ blockSize: height }} />
    </tr>
  );
}

/** The edge of a column header. Drag it, or focus it and use Left and Right. */
export function ResizeHandle({ label, width, onResize }: { label: string; width: number; onResize: (width: number, done: boolean) => void }) {
  const drag = useRef<{ x: number; width: number; last: number } | null>(null);
  const onKey = (e: KeyboardEvent) => {
    const next = { ArrowLeft: width - 16, ArrowRight: width + 16, Home: MIN_WIDTH, End: MAX_WIDTH }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onResize(next, true);
  };
  const end = () => {
    if (drag.current && drag.current.last !== drag.current.width) onResize(drag.current.last, true);
    drag.current = null;
  };
  return (
    <span
      role="separator"
      tabIndex={0}
      className="dt--table__resize"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={width}
      aria-valuemin={MIN_WIDTH}
      aria-valuemax={MAX_WIDTH}
      aria-valuetext={`${width} pixels`}
      onKeyDown={onKey}
      onPointerDown={(e: PointerEvent<HTMLSpanElement>) => {
        e.preventDefault();
        e.currentTarget.setPointerCapture?.(e.pointerId);
        drag.current = { x: e.clientX, width, last: width };
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        drag.current.last = drag.current.width + e.clientX - drag.current.x;
        onResize(drag.current.last, false);
      }}
      onPointerUp={end}
      onPointerCancel={end}
    />
  );
}

interface ColumnSettingsProps {
  layout: DataTableColumnLayout[];
  headers: { key: string; header: string; required?: boolean }[];
  canHide: boolean;
  canMove: boolean;
  canPin: boolean;
  onChange: (layout: DataTableColumnLayout[], message: string) => void;
}

/** The list in the column settings: show, pin and move each column. */
export function ColumnSettings({ layout, headers, canHide, canMove, canPin, onChange }: ColumnSettingsProps) {
  const list = useRef<HTMLUListElement>(null);
  const refocus = useRef<{ key: string; action: string } | null>(null);
  // Moving a row in the list can take focus away from its button.
  useLayoutEffect(() => {
    const target = refocus.current;
    if (!target) return;
    refocus.current = null;
    const item = [...(list.current?.children ?? [])].find((c) => (c as HTMLElement).dataset.column === target.key);
    const buttons = [...(item?.querySelectorAll('button') ?? [])].filter((b) => !b.disabled);
    (buttons.find((b) => b.dataset.action === target.action) ?? buttons[buttons.length - 1])?.focus();
  }, [layout]);
  const headerOf = (key: string) => headers.find((h) => h.key === key)!;
  const move = (i: number, by: 1 | -1) => {
    const next = [...layout];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    refocus.current = { key: layout[i].key, action: by < 0 ? 'up' : 'down' };
    onChange(next, `${headerOf(layout[i].key).header} moved to position ${i + by + 1} of ${layout.length}`);
  };
  const togglePin = (l: DataTableColumnLayout) => {
    refocus.current = { key: l.key, action: 'pin' };
    const next = layout.map((x) => (x.key === l.key ? { ...x, pinned: !x.pinned } : x));
    onChange([...next.filter((x) => x.pinned), ...next.filter((x) => !x.pinned)], `${headerOf(l.key).header} ${l.pinned ? 'no longer pinned' : 'pinned'}`);
  };
  return (
    <ul ref={list} className="dt--table-columns" aria-label="Columns">
      {layout.map((l, i) => {
        const { header, required } = headerOf(l.key);
        return (
          <li key={l.key} data-column={l.key} className="dt--table-columns__item">
            {canHide ? (
              <Checkbox
                label={header}
                checked={!l.hidden || !!required}
                disabled={required}
                onChange={() => onChange(layout.map((x) => (x.key === l.key ? { ...x, hidden: !x.hidden } : x)), `${header} ${l.hidden ? 'shown' : 'hidden'}`)}
              />
            ) : (
              <span>{header}</span>
            )}
            <span className="dt--table-columns__actions">
              {canPin && (
                <Button kind="ghost" size="sm" icon={Pin} hideLabel data-action="pin" aria-pressed={!!l.pinned} onClick={() => togglePin(l)}>
                  {`Pin ${header}`}
                </Button>
              )}
              {canMove && (
                <>
                  <Button kind="ghost" size="sm" icon={ArrowUp} hideLabel data-action="up" disabled={i === 0 || !!layout[i - 1].pinned !== !!l.pinned} onClick={() => move(i, -1)}>
                    {`Move ${header} up`}
                  </Button>
                  <Button kind="ghost" size="sm" icon={ArrowDown} hideLabel data-action="down" disabled={i === layout.length - 1 || !!layout[i + 1].pinned !== !!l.pinned} onClick={() => move(i, 1)}>
                    {`Move ${header} down`}
                  </Button>
                </>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

interface EditableCellProps<Row> {
  /** Names the field, such as "Owner of host-sample-01". */
  label: string;
  value: string;
  editor: CellEditor<Row>;
  row: Row;
  editing: boolean;
  onOpen: () => void;
  onClose: () => void;
  onSave: (value: string) => void;
  children: ReactNode;
}

/** A cell that turns into a field. Enter or leaving the field saves, Esc cancels. */
export function EditableCell<Row>({ label, value, editor, row, editing, onOpen, onClose, onSave, children }: EditableCellProps<Row>) {
  const id = useDtId('cell');
  const [draft, setDraft] = useState(value);
  const [error, setError] = useState<string>();
  const button = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement & HTMLSelectElement>(null);
  const returnFocus = useRef(false);
  // A field that is removed while it has focus also loses focus, which must not save a second time.
  const closed = useRef(true);
  useEffect(() => {
    if (editing) {
      closed.current = false;
      field.current?.focus();
      if (editor.type !== 'select') field.current?.select();
    } else if (returnFocus.current) {
      returnFocus.current = false;
      button.current?.focus();
    }
  }, [editing]); // eslint-disable-line react-hooks/exhaustive-deps
  const finish = (save: boolean, focus: boolean) => {
    if (closed.current) return;
    if (save && draft !== value) {
      const problem = editor.type === 'number' && (draft.trim() === '' || Number.isNaN(Number(draft))) ? 'Enter a number' : editor.validate?.(draft, row);
      if (problem) {
        setError(problem);
        return;
      }
    }
    closed.current = true;
    returnFocus.current = focus;
    setError(undefined);
    onClose();
    if (save && draft !== value) onSave(draft);
  };
  if (!editing) {
    return (
      <button
        ref={button}
        type="button"
        className="dt--table__edit"
        onClick={() => {
          setDraft(value);
          onOpen();
        }}
      >
        <span className="dt--table__edit-value">{children}</span>
        <span className="dt--visually-hidden">{`, edit ${label}`}</span>
        <Pencil size={16} aria-hidden className="dt--table__edit-icon" />
      </button>
    );
  }
  const props = {
    ref: field,
    value: draft,
    'aria-label': label,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? id : undefined,
    onChange: (e: { target: { value: string } }) => setDraft(e.target.value),
    onBlur: () => finish(true, false),
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();
      finish(e.key === 'Enter', true);
    },
  };
  return (
    <span className={cx('dt--table__editing', error && 'dt--field--invalid')}>
      {editor.type === 'select' ? (
        <select {...props} className="dt--select dt--table__editor">
          {(editor.options ?? []).map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input {...props} className="dt--input dt--table__editor" type="text" inputMode={editor.type === 'number' ? 'decimal' : undefined} autoComplete="off" />
      )}
      {error && (
        <span className="dt--error-text" id={id} role="alert">
          {error}
        </span>
      )}
    </span>
  );
}
