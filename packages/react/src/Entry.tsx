import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { Calendar, ChevronLeft, ChevronRight, CircleX, Minus, Plus } from '@balxor/icons';
import { InlineNotification } from './Notification';
import { cx, useDtId, type ControlSize } from './util';

// Validation follows PAT-006; disabled and read-only follow PAT-010.

function FieldMessages({ id, helperText, error }: { id: string; helperText?: ReactNode; error?: string }) {
  if (error)
    return (
      <div className="dt--error-text" id={`${id}-error`}>
        {error}
      </div>
    );
  return helperText ? (
    <div className="dt--helper" id={`${id}-helper`}>
      {helperText}
    </div>
  ) : null;
}

const describedBy = (id: string, helperText?: ReactNode, error?: string) => (error ? `${id}-error` : helperText ? `${id}-helper` : undefined);

// CMP-029 Number input

export interface NumberInputProps {
  /** Names the value and its unit, such as "Retention (days)". */
  label: string;
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  /** States the range and unit, such as "1 to 365 days". */
  helperText?: ReactNode;
  /** An error set by the form, such as one returned by the server. Replaces the built-in range check message. */
  invalidText?: string;
  size?: ControlSize;
  hideSteppers?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  id?: string;
  name?: string;
}

const decimals = (n: number) => (String(n).split('.')[1] ?? '').length;

export function NumberInput({
  label,
  value,
  defaultValue = null,
  onChange,
  min,
  max,
  step = 1,
  helperText,
  invalidText,
  size = 'md',
  hideSteppers = false,
  disabled = false,
  readOnly = false,
  id,
  name,
}: NumberInputProps) {
  const autoId = useDtId('number');
  const inputId = id ?? autoId;
  const [inner, setInner] = useState<number | null>(defaultValue);
  const current = value === undefined ? inner : value;
  const [text, setText] = useState(current === null ? '' : String(current));
  const [rangeError, setRangeError] = useState<string>();

  useEffect(() => {
    setText(current === null ? '' : String(current));
  }, [current]);

  const rangeText = min !== undefined && max !== undefined ? `Enter a number from ${min} to ${max}` : min !== undefined ? `Enter a number of at least ${min}` : max !== undefined ? `Enter a number up to ${max}` : 'Enter a number';
  const commit = (next: number | null) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  const clamp = (n: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n));
  const round = (n: number) => Number(n.toFixed(decimals(step)));
  const stepBy = (count: number) => {
    if (disabled || readOnly) return;
    const base = current ?? (count > 0 ? (min ?? 0) - step : (max ?? 0) + step);
    const next = clamp(round(base + count * step));
    setRangeError(undefined);
    commit(next);
  };

  const validate = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setRangeError(undefined);
      commit(null);
      return;
    }
    const n = Number(trimmed.replace(',', '.'));
    if (Number.isNaN(n) || (min !== undefined && n < min) || (max !== undefined && n > max)) {
      setRangeError(rangeText);
      return;
    }
    setRangeError(undefined);
    commit(n);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const map: Record<string, () => void> = {
      ArrowUp: () => stepBy(1),
      ArrowDown: () => stepBy(-1),
      PageUp: () => stepBy(10),
      PageDown: () => stepBy(-10),
      Home: () => min !== undefined && !readOnly && commit(min),
      End: () => max !== undefined && !readOnly && commit(max),
    };
    if (map[e.key]) {
      e.preventDefault();
      map[e.key]();
    }
  };

  const error = invalidText ?? rangeError;
  return (
    <div className={cx('dt--field', error && 'dt--field--invalid', readOnly && 'dt--field--readonly')}>
      <label className="dt--label" htmlFor={inputId}>
        {label}
      </label>
      <div className="dt--field__wrapper dt--number">
        <input
          id={inputId}
          name={name}
          type="text"
          inputMode={step % 1 === 0 && (min ?? 0) >= 0 ? 'numeric' : 'decimal'}
          className={cx('dt--input', `dt--size-${size}`)}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={validate}
          onKeyDown={onKey}
          disabled={disabled}
          readOnly={readOnly}
          role="spinbutton"
          aria-valuenow={current ?? undefined}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(inputId, helperText, error)}
          autoComplete="off"
        />
        {error && <CircleX size={16} aria-hidden className="dt--field__icon dt--number__error-icon" />}
        {!hideSteppers && (
          <span className="dt--number__steppers">
            <button type="button" tabIndex={-1} className="dt--number__step" aria-label={`Decrease ${label}`} onClick={() => stepBy(-1)} disabled={disabled || readOnly || (min !== undefined && current !== null && current <= min)}>
              <Minus size={16} aria-hidden />
            </button>
            <button type="button" tabIndex={-1} className="dt--number__step" aria-label={`Increase ${label}`} onClick={() => stepBy(1)} disabled={disabled || readOnly || (max !== undefined && current !== null && current >= max)}>
              <Plus size={16} aria-hidden />
            </button>
          </span>
        )}
      </div>
      <FieldMessages id={inputId} helperText={helperText} error={error} />
    </div>
  );
}

// CMP-028 Date picker. Dates are ISO strings, "2026-12-15". Typed dates use the same format, which the label or helper text states.

const pad = (n: number) => String(n).padStart(2, '0');
const toIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromIso = (s: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim());
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return toIso(d) === s.trim() ? d : null;
};
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last));
};
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const WEEKDAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export interface DatePickerProps {
  label: string;
  /** Simple: a field only. Single: one date with a calendar. Range: start and end dates. */
  variant?: 'simple' | 'single' | 'range';
  /** ISO date, or for a range the start date. */
  value?: string;
  /** End date of a range. */
  endValue?: string;
  defaultValue?: string;
  defaultEndValue?: string;
  onChange?: (value: string, endValue?: string) => void;
  /** Earliest and latest allowed dates, ISO. */
  min?: string;
  max?: string;
  helperText?: ReactNode;
  invalidText?: string;
  size?: ControlSize;
  disabled?: boolean;
  readOnly?: boolean;
  /** Today, for tests and stories. Defaults to the current date. */
  today?: string;
}

export function DatePicker({
  label,
  variant = 'single',
  value,
  endValue,
  defaultValue = '',
  defaultEndValue = '',
  onChange,
  min,
  max,
  helperText = 'Format: YYYY-MM-DD',
  invalidText,
  size = 'md',
  disabled = false,
  readOnly = false,
  today,
}: DatePickerProps) {
  const id = useDtId('date');
  const range = variant === 'range';
  const [innerStart, setInnerStart] = useState(defaultValue);
  const [innerEnd, setInnerEnd] = useState(defaultEndValue);
  const start = value ?? innerStart;
  const end = endValue ?? innerEnd;
  const [startText, setStartText] = useState(start);
  const [endText, setEndText] = useState(end);
  const [error, setError] = useState<string>();
  const [open, setOpen] = useState(false);
  const [picking, setPicking] = useState<'start' | 'end'>('start');
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => setStartText(start), [start]);
  useEffect(() => setEndText(end), [end]);

  const todayDate = (today && fromIso(today)) || new Date();
  const minDate = min ? fromIso(min) : null;
  const maxDate = max ? fromIso(max) : null;
  const allowed = (d: Date) => (!minDate || d >= minDate) && (!maxDate || d <= maxDate);

  const commit = (s: string, e?: string) => {
    if (value === undefined) setInnerStart(s);
    if (range && endValue === undefined) setInnerEnd(e ?? '');
    onChange?.(s, range ? e : undefined);
  };

  const check = (s: string, e: string) => {
    for (const t of range ? [s, e] : [s]) {
      if (!t) continue;
      const d = fromIso(t);
      if (!d) return 'Enter a date as YYYY-MM-DD';
      if (!allowed(d)) return min && max ? `Enter a date from ${min} to ${max}` : min ? `Enter a date on or after ${min}` : `Enter a date on or before ${max}`;
    }
    if (range && s && e && e < s) return 'The end date must be on or after the start date';
    return undefined;
  };

  const validate = () => {
    const problem = check(startText.trim(), endText.trim());
    setError(problem);
    if (!problem) commit(startText.trim(), endText.trim());
  };

  const select = (d: Date) => {
    const iso = toIso(d);
    if (!range) {
      setError(undefined);
      commit(iso);
      close();
      return;
    }
    if (picking === 'start' || (start && iso < start)) {
      commit(iso, '');
      setPicking('end');
    } else {
      setError(undefined);
      commit(start, iso);
      setPicking('start');
      close();
    }
  };

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  const shownError = invalidText ?? error;
  const field = (which: 'start' | 'end') => {
    const fid = range ? `${id}-${which}` : id;
    const text = which === 'start' ? startText : endText;
    return (
      <div className="dt--date__field" key={which}>
        <label className="dt--label" htmlFor={fid}>
          {range ? (which === 'start' ? 'Start date' : 'End date') : label}
        </label>
        <input
          id={fid}
          className={cx('dt--input', `dt--size-${size}`)}
          value={text}
          placeholder="YYYY-MM-DD"
          onChange={(e) => (which === 'start' ? setStartText(e.target.value) : setEndText(e.target.value))}
          onBlur={validate}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={shownError ? true : undefined}
          aria-describedby={describedBy(id, helperText, shownError)}
          autoComplete="off"
        />
      </div>
    );
  };

  const Group = range ? 'fieldset' : 'div';
  return (
    <Group className={cx('dt--field', 'dt--date', shownError && 'dt--field--invalid', readOnly && 'dt--field--readonly', range && 'dt--selection-group')}>
      {range && <legend className="dt--label">{label}</legend>}
      <div className="dt--date__row">
        {field('start')}
        {range && field('end')}
        {variant !== 'simple' && (
          <button
            ref={trigger}
            type="button"
            className={cx('dt--date__trigger', `dt--size-${size}`)}
            aria-label={`Choose ${label.toLowerCase()}`}
            aria-haspopup="dialog"
            aria-expanded={open}
            disabled={disabled || readOnly}
            onClick={() => {
              setPicking('start');
              setOpen(!open);
            }}
          >
            <Calendar size={16} aria-hidden />
          </button>
        )}
      </div>
      <FieldMessages id={id} helperText={helperText} error={shownError} />
      {open && (
        <CalendarDialog
          label={`Choose ${label.toLowerCase()}`}
          initial={fromIso(picking === 'end' ? end || start : start) ?? (allowed(todayDate) ? todayDate : minDate ?? todayDate)}
          today={todayDate}
          start={fromIso(start)}
          end={range ? fromIso(end) : null}
          allowed={allowed}
          onSelect={select}
          onClose={close}
        />
      )}
    </Group>
  );
}

function CalendarDialog({ label, initial, today, start, end, allowed, onSelect, onClose }: { label: string; initial: Date; today: Date; start: Date | null; end: Date | null; allowed: (d: Date) => boolean; onSelect: (d: Date) => void; onClose: () => void }) {
  const [focus, setFocus] = useState(initial);
  const grid = useRef<HTMLTableElement>(null);
  const headingId = useDtId('calendar');

  useEffect(() => {
    grid.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
  }, [focus]);

  const first = new Date(focus.getFullYear(), focus.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7;
  const gridStart = addDays(first, -offset);
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(gridStart, w * 7 + d)));
  const same = (a: Date | null, b: Date) => !!a && toIso(a) === toIso(b);
  const inRange = (d: Date) => !!start && !!end && d > start && d < end;
  const monthName = focus.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

  const onKey = (e: KeyboardEvent) => {
    const weekday = (focus.getDay() + 6) % 7;
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focus, -1),
      ArrowRight: () => addDays(focus, 1),
      ArrowUp: () => addDays(focus, -7),
      ArrowDown: () => addDays(focus, 7),
      PageUp: () => addMonths(focus, -1),
      PageDown: () => addMonths(focus, 1),
      Home: () => addDays(focus, -weekday),
      End: () => addDays(focus, 6 - weekday),
    };
    if (moves[e.key]) {
      e.preventDefault();
      setFocus(moves[e.key]());
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div className="dt--calendar" role="dialog" aria-modal="false" aria-label={label} onKeyDown={onKey}>
      <div className="dt--calendar__header">
        <button type="button" className="dt--calendar__nav" aria-label="Previous month" onClick={() => setFocus(addMonths(focus, -1))}>
          <ChevronLeft size={16} aria-hidden />
        </button>
        <span className="dt--calendar__month" id={headingId} aria-live="polite">
          {monthName}
        </span>
        <button type="button" className="dt--calendar__nav" aria-label="Next month" onClick={() => setFocus(addMonths(focus, 1))}>
          <ChevronRight size={16} aria-hidden />
        </button>
      </div>
      <table className="dt--calendar__grid" role="grid" aria-labelledby={headingId} ref={grid}>
        <thead>
          <tr>
            {WEEKDAYS.map((d, i) => (
              <th key={d} scope="col" abbr={WEEKDAY_NAMES[i]}>
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={toIso(week[0])}>
              {week.map((d) => {
                const selected = same(start, d) || same(end, d);
                const outside = d.getMonth() !== focus.getMonth();
                const ok = allowed(d);
                return (
                  <td key={toIso(d)} role="gridcell" aria-selected={selected || undefined}>
                    <button
                      type="button"
                      tabIndex={same(focus, d) ? 0 : -1}
                      className={cx('dt--calendar__day', outside && 'dt--calendar__day--outside', selected && 'dt--calendar__day--selected', inRange(d) && 'dt--calendar__day--range', same(today, d) && 'dt--calendar__day--today')}
                      aria-label={d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + (same(today, d) ? ', today' : '')}
                      aria-current={same(today, d) ? 'date' : undefined}
                      disabled={!ok}
                      onClick={() => onSelect(d)}
                      onFocus={() => !same(focus, d) && setFocus(d)}
                    >
                      {d.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// CMP-030 Form

export interface FormError {
  /** Id of the field with the error. The summary links to it. */
  fieldId: string;
  message: string;
}

export interface FormProps {
  title?: string;
  description?: ReactNode;
  headingLevel?: 1 | 2 | 3;
  /** Page: actions left, primary first. Panel and dialog: actions full width, primary on the right. */
  variant?: 'page' | 'panel' | 'dialog';
  /** Errors after a failed submit. The summary appears and takes focus (PAT-006). */
  errors?: FormError[];
  /** Fields are disabled and the primary action shows inline loading while true. */
  submitting?: boolean;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  /** The commit actions, such as a secondary Cancel and a primary Create (PAT-002). */
  actions: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Form({ title, description, headingLevel = 2, variant = 'page', errors = [], submitting = false, onSubmit, actions, children, className }: FormProps) {
  const id = useDtId('form');
  const summary = useRef<HTMLDivElement>(null);
  const Heading = `h${headingLevel}` as const;
  const count = errors.length;
  const errorKey = errors.map((e) => e.fieldId).join(' ');

  useEffect(() => {
    if (errorKey) summary.current?.focus();
  }, [errorKey]);

  return (
    <form
      className={cx('dt--form', `dt--form--${variant}`, className)}
      aria-labelledby={title ? `${id}-title` : undefined}
      aria-busy={submitting || undefined}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!submitting) onSubmit?.(e);
      }}
    >
      {(title || description) && (
        <div className="dt--form__header">
          {title && (
            <Heading id={`${id}-title`} className={cx('dt--form__title', variant !== 'page' && 'dt--form__title--compact')}>
              {title}
            </Heading>
          )}
          {description && <p className="dt--form__description">{description}</p>}
        </div>
      )}
      {count > 0 && (
        <div ref={summary} tabIndex={-1} className="dt--form__summary">
          <InlineNotification kind="error" title={count === 1 ? 'Fix 1 field to continue' : `Fix ${count} fields to continue`}>
            <ul className="dt--form__errors">
              {errors.map((err) => (
                <li key={err.fieldId}>
                  <a className="dt--link" href={`#${err.fieldId}`} onClick={(e) => { e.preventDefault(); document.getElementById(err.fieldId)?.focus(); }}>
                    {err.message}
                  </a>
                </li>
              ))}
            </ul>
          </InlineNotification>
        </div>
      )}
      <fieldset className="dt--form__body" disabled={submitting}>
        {children}
      </fieldset>
      <div className="dt--form__actions dt--btn-set">{actions}</div>
    </form>
  );
}

export interface FormGroupProps {
  legend: string;
  description?: ReactNode;
  children: ReactNode;
}

export function FormGroup({ legend, description, children }: FormGroupProps) {
  const id = useDtId('form-group');
  return (
    <fieldset className="dt--form__group" aria-describedby={description ? `${id}-description` : undefined}>
      <legend className="dt--form__group-title">{legend}</legend>
      {description && (
        <p className="dt--form__group-description" id={`${id}-description`}>
          {description}
        </p>
      )}
      <div className="dt--form__fields">{children}</div>
    </fieldset>
  );
}
