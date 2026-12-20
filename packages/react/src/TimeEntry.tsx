import { Clock } from '@balxor/icons';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { FieldFrame, Options, useListbox } from './Combo';
import { DatePicker } from './Entry';
import { cx, useDtId, type ControlSize } from './util';

// CMP-059 Time picker. Values are "HH:mm" in 24 hours, whatever the field shows.

const pad = (n: number) => String(n).padStart(2, '0');
const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
const isTime = (time?: string): time is string => !!time && /^([01]\d|2[0-3]):[0-5]\d$/.test(time);

/** How a locale writes a time. A locale with other words than AM and PM uses 24 hours, so that a typed time can be read. */
export function timeFormat(locale?: string) {
  const options = { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' } as const;
  let format = new Intl.DateTimeFormat(locale ? new Intl.Locale(locale, { numberingSystem: 'latn' }).toString() : 'en-GB', options);
  const period = format.formatToParts(0).find((p) => p.type === 'dayPeriod')?.value;
  const twelve = !!period && /^[ap]\.?\s?m/i.test(period);
  if (period && !twelve) format = new Intl.DateTimeFormat('en-GB', options);
  // Some locales put a narrow space before AM and PM that is hard to type.
  const write = (time: string) => (isTime(time) ? format.format(minutes(time) * 60000).replace(/[\u202f\u00a0]/g, ' ') : time);
  return { write, example: write('14:30'), letters: twelve ? 'HH:MM AM or PM' : write('14:30').replace('14', 'HH').replace('30', 'MM') };
}

/** Reads "14:30", "14.30", "1430", "9" and "2:30 pm". */
function readTime(text: string): string | null {
  const m = /^(\d{1,2})(?:[:.\s]?(\d{2}))?\s*(?:([ap])\.?\s?m\.?)?$/i.exec(text.trim());
  if (!m) return null;
  let hour = Number(m[1]);
  const period = m[3]?.toLowerCase();
  if (period) {
    if (hour < 1 || hour > 12) return null;
    hour = (hour % 12) + (period === 'p' ? 12 : 0);
  }
  const time = `${pad(hour)}:${m[2] ?? '00'}`;
  return isTime(time) ? time : null;
}

export interface TimePickerProps {
  label: string;
  /** "HH:mm" in 24 hours, such as "14:30". */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Minutes between the times in the list. Any minute can be typed. */
  step?: number;
  /** Earliest and latest allowed time, "HH:mm". */
  min?: string;
  max?: string;
  /** Locale of the user, such as "id-ID". It sets how times are written and typed. Values stay "HH:mm". */
  locale?: string;
  helperText?: ReactNode;
  invalidText?: string;
  size?: ControlSize;
  disabled?: boolean;
  readOnly?: boolean;
}

export function TimePicker({ label, value, defaultValue = '', onChange, step = 30, min, max, locale, helperText, invalidText, size = 'md', disabled = false, readOnly = false }: TimePickerProps) {
  const id = useDtId('time');
  const format = useMemo(() => timeFormat(locale), [locale]);
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const [text, setText] = useState(format.write(current));
  const [problem, setProblem] = useState<string>();
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => setText(format.write(current)), [current, format]);

  const options = useMemo(() => {
    const from = isTime(min) ? minutes(min) : 0;
    const to = isTime(max) ? minutes(max) : 24 * 60 - 1;
    const all: string[] = [];
    for (let m = Math.ceil(from / step) * step; m <= to; m += step) all.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
    return all.map((t) => ({ id: t, label: format.write(t) }));
  }, [min, max, step, format]);
  const { active, setActive, step: move, list } = useListbox(options, open);

  /** The list opens at the time in the field, or at the next one after it. */
  const show = () => {
    if (disabled || readOnly || !options.length) return;
    const time = readTime(text);
    const at = time ? options.findIndex((o) => minutes(o.id) >= minutes(time)) : 0;
    setActive(at < 0 ? options.length - 1 : at);
    setOpen(true);
  };
  const commit = (next: string) => {
    if (value === undefined) setInner(next);
    if (next !== current) onChange?.(next);
    setText(format.write(next));
    setProblem(undefined);
  };
  const validate = () => {
    setOpen(false);
    if (readOnly) return;
    if (!text.trim()) return commit('');
    const time = readTime(text);
    if (!time) return setProblem(`Enter a time as ${format.letters}, such as ${format.example}`);
    if ((isTime(min) && time < min) || (isTime(max) && time > max)) {
      return setProblem(min && max ? `Enter a time from ${format.write(min)} to ${format.write(max)}` : min ? `Enter a time of ${format.write(min)} or later` : `Enter a time of ${format.write(max!)} or earlier`);
    }
    commit(time);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (open) move(e.key === 'ArrowDown' ? 1 : -1);
      else show();
    } else if (e.key === 'Enter' && open && options[active]) {
      e.preventDefault();
      commit(options[active].id);
      setOpen(false);
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
    }
  };
  const error = invalidText ?? problem;
  const helper = helperText === undefined ? `Format: ${format.letters}` : helperText;
  return (
    <FieldFrame id={id} label={label} helperText={error ? undefined : helper} invalid={!!error} invalidText={error} size={size} disabled={disabled} className={cx('dt--time', readOnly && 'dt--field--readonly')}>
      <div className="dt--field__wrapper dt--combo__wrapper">
        <input
          ref={input}
          id={`${id}-input`}
          className={cx('dt--input', 'dt--combo__input', `dt--size-${size}`)}
          role="combobox"
          aria-expanded={open}
          aria-controls={open ? `${id}-list` : undefined}
          aria-autocomplete="none"
          aria-activedescendant={open && active >= 0 ? `${id}-list-${active}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : helper ? `${id}-helper` : undefined}
          autoComplete="off"
          value={text}
          disabled={disabled}
          readOnly={readOnly}
          onChange={(e) => {
            setText(e.target.value);
            setProblem(undefined);
            // Typing closes the list, so Enter does not replace the typed time with a time of the list.
            setOpen(false);
          }}
          onBlur={validate}
          onKeyDown={onKey}
        />
        <button
          type="button"
          tabIndex={-1}
          className="dt--combo__clear"
          aria-label={open ? `Close the times for ${label}` : `Show the times for ${label}`}
          disabled={disabled || readOnly}
          onPointerDown={(e) => e.preventDefault()}
          onClick={() => {
            input.current?.focus();
            if (open) setOpen(false);
            else show();
          }}
        >
          <Clock size={16} aria-hidden />
        </button>
        {open && (
          <Options
            id={`${id}-list`}
            label={label}
            options={options}
            active={active}
            selected={(t) => t === current}
            multi={false}
            list={list}
            emptyText=""
            onPick={(o) => {
              commit(o.id);
              setOpen(false);
            }}
            onHover={setActive}
          />
        )}
      </div>
    </FieldFrame>
  );
}

export interface DateTimePickerProps {
  /** Names both fields, such as "Mute until". */
  label: string;
  /** "2026-12-20T14:30", or "" when the date or the time is missing. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Earliest and latest allowed date and time, such as "2026-12-20T14:30". */
  min?: string;
  max?: string;
  /** Minutes between the times in the list. */
  step?: number;
  locale?: string;
  /** Such as the time zone: "Times are in WIB (UTC+7)". */
  helperText?: ReactNode;
  invalidText?: string;
  size?: ControlSize;
  disabled?: boolean;
  readOnly?: boolean;
  /** Today, for tests and stories. Defaults to the current date. */
  today?: string;
}

const split = (v: string) => ({ date: v.slice(0, 10), time: v.slice(11, 16) });

/** A date and a time for one moment. */
export function DateTimePicker({ label, value, defaultValue = '', onChange, min, max, step, locale, helperText, invalidText, size = 'md', disabled = false, readOnly = false, today }: DateTimePickerProps) {
  const id = useDtId('date-time');
  const [parts, setParts] = useState(split(value ?? defaultValue));
  const latest = useRef(parts);
  latest.current = parts;
  const [problem, setProblem] = useState<string>();
  // A new value from outside replaces both fields. The empty value that this component reports while one half is missing does not.
  const reported = useRef(value ?? defaultValue);
  useEffect(() => {
    if (value === undefined || value === reported.current) return;
    reported.current = value;
    setParts(split(value));
    setProblem(undefined);
  }, [value]);
  const format = useMemo(() => timeFormat(locale), [locale]);
  const written = (v: string) => {
    const date = new Date(`${v.slice(0, 10)}T00:00:00Z`).toLocaleDateString(locale ?? 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    return `${date}, ${format.write(v.slice(11, 16))}`;
  };
  const outside = (v: string) => {
    if (v && min && v < min) return `Enter ${written(min)} or later`;
    if (v && max && v > max) return `Enter ${written(max)} or earlier`;
    return undefined;
  };
  const change = (next: { date: string; time: string }) => {
    latest.current = next;
    setParts(next);
    const v = next.date && next.time ? `${next.date}T${next.time}` : '';
    const error = outside(v);
    setProblem(error);
    const report = error ? '' : v;
    if (report === reported.current) return;
    reported.current = report;
    onChange?.(report);
  };
  const error = invalidText ?? problem;
  return (
    <fieldset
      className={cx('dt--field', 'dt--selection-group', 'dt--date-time')}
      aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget)) return;
        // A field reports its value on blur, before this runs. A field with text that it cannot read shows its own error.
        const { date, time } = latest.current;
        const [dateText, timeText] = [...e.currentTarget.querySelectorAll('input')].map((i) => i.value.trim());
        if (date && !time && !timeText) setProblem('Enter a time');
        if (time && !date && !dateText) setProblem('Enter a date');
      }}
    >
      <legend className="dt--label">{label}</legend>
      <div className="dt--date-time__row">
        <DatePicker label="Date" value={parts.date} onChange={(date) => change({ ...parts, date })} min={min?.slice(0, 10)} max={max?.slice(0, 10)} locale={locale} size={size} disabled={disabled} readOnly={readOnly} today={today} />
        <TimePicker label="Time" value={parts.time} onChange={(time) => change({ ...parts, time })} step={step} locale={locale} size={size} disabled={disabled} readOnly={readOnly} />
      </div>
      {error ? (
        <div className="dt--error-text" id={`${id}-error`} role="alert">
          {error}
        </div>
      ) : (
        helperText && (
          <div className="dt--helper" id={`${id}-helper`}>
            {helperText}
          </div>
        )
      )}
    </fieldset>
  );
}
