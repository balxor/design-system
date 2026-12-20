import { Check, Pencil, X } from '@balxor/icons';
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type RefObject } from 'react';
import { Button } from './Button';
import { cx, useDtId, type ControlSize } from './util';

// CMP-069 Edit in place: text that turns into a field where it stands.

export interface EditInPlaceProps {
  /** Names the value, such as "Incident title". */
  label: string;
  value: string;
  /** Saves the new value. With a promise, the field stays open until it ends, and shows `saveErrorText` when it fails. */
  onSave: (value: string) => void | Promise<unknown>;
  /** Returns the problem with a value, or nothing when it can be saved. */
  validate?: (value: string) => string | undefined;
  /** Shown when there is no value. */
  emptyText?: string;
  /** Several lines. Enter then starts a new line, and Ctrl or Cmd with Enter saves. */
  multiline?: boolean;
  /** Shows the label above the value. Without it, the label is only read. */
  showLabel?: boolean;
  size?: ControlSize;
  /** `heading` is for the name of an object. Put the component inside the heading element. */
  text?: 'body' | 'heading';
  readOnly?: boolean;
  saveErrorText?: string;
}

export function EditInPlace({ label, value, onSave, validate, emptyText = 'Not set', multiline = false, showLabel = false, size = 'md', text = 'body', readOnly = false, saveErrorText = 'The change was not saved. Try again.' }: EditInPlaceProps) {
  const id = useDtId('edit');
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [error, setError] = useState<string>();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const root = useRef<HTMLSpanElement>(null);
  const field = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);
  // A field that is removed while it has focus also loses focus, which must not save a second time.
  const busy = useRef(false);

  useEffect(() => {
    if (editing) {
      field.current?.focus();
      if (!multiline) field.current?.select();
    } else if (returnFocus.current) {
      returnFocus.current = false;
      button.current?.focus();
    }
  }, [editing]); // eslint-disable-line react-hooks/exhaustive-deps

  const open = () => {
    setDraft(value);
    setError(undefined);
    setMessage('');
    busy.current = false;
    setEditing(true);
  };
  const close = (focus: boolean) => {
    busy.current = true;
    returnFocus.current = focus;
    setError(undefined);
    setEditing(false);
  };
  const save = async (focus: boolean) => {
    if (busy.current) return;
    const next = draft.trim();
    if (next === value) return close(focus);
    const problem = validate?.(next);
    if (problem) return setError(problem);
    setError(undefined);
    busy.current = true;
    try {
      const result = onSave(next);
      if (result instanceof Promise) {
        setSaving(true);
        await result;
      }
      close(focus);
      setMessage(`${label} saved`);
    } catch {
      busy.current = false;
      setError(saveErrorText);
    } finally {
      setSaving(false);
    }
  };

  const status = (
    <span className="dt--visually-hidden" role="status">
      {saving ? 'Saving' : message}
    </span>
  );
  const heading = text === 'heading' && 'dt--edit--heading';
  if (!editing) {
    const shown = value ? value : <span className="dt--edit__empty">{emptyText}</span>;
    return (
      <span className={cx('dt--edit', `dt--size-${size}`, heading)}>
        {showLabel && (
          <span className="dt--label" aria-hidden={!readOnly || undefined}>
            {label}
          </span>
        )}
        {readOnly ? (
          <span className="dt--edit__value dt--edit__value--read-only">{shown}</span>
        ) : (
          <button ref={button} type="button" className="dt--edit__value" onClick={open}>
            <span className="dt--edit__text">{shown}</span>
            <span className="dt--visually-hidden">{`, edit ${label}`}</span>
            <Pencil size={16} aria-hidden className="dt--edit__icon" />
          </button>
        )}
        {status}
      </span>
    );
  }

  const props = {
    id,
    value: draft,
    readOnly: saving,
    autoComplete: 'off',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
    onChange: (e: { target: { value: string } }) => setDraft(e.target.value),
  };
  return (
    <span
      ref={root}
      className={cx('dt--edit dt--edit--open', `dt--size-${size}`, heading, error && 'dt--field--invalid')}
      onKeyDown={(e: KeyboardEvent) => {
        if (e.nativeEvent.isComposing) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          if (!saving) close(true);
        } else if (e.key === 'Enter' && e.target === field.current && (!multiline || e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          void save(true);
        }
      }}
      onBlur={(e: FocusEvent) => {
        // Another window in front does not end the edit: the field then stays the active element.
        if (root.current?.contains(e.relatedTarget as Node | null) || document.activeElement === e.target) return;
        void save(false);
      }}
    >
      <label htmlFor={id} className={showLabel ? 'dt--label' : 'dt--visually-hidden'}>
        {label}
      </label>
      <span className="dt--edit__row">
        {multiline ? <textarea ref={field as RefObject<HTMLTextAreaElement>} className="dt--input dt--textarea" {...props} /> : <input ref={field as RefObject<HTMLInputElement>} className="dt--input" type="text" {...props} />}
        <span className="dt--edit__actions">
          <Button kind="ghost" size={size} icon={Check} hideLabel disabled={saving} onClick={() => void save(true)}>
            Save
          </Button>
          <Button kind="ghost" size={size} icon={X} hideLabel disabled={saving} onClick={() => close(true)}>
            Cancel
          </Button>
        </span>
      </span>
      {error && (
        <span className="dt--error-text" id={`${id}-error`} role="alert">
          {error}
        </span>
      )}
      {status}
    </span>
  );
}
