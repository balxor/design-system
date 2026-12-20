import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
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

// CMP-028 Date picker. Values are ISO strings, "2026-12-15" or "2026-12" for a month. The field shows and reads them in the format of the locale.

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
/** How one locale writes a date and starts its week. Without a locale, dates are written as YYYY-MM-DD and weeks start on Monday. */
interface DateFormat {
  /** Order of the parts and the characters between them, such as day "/" month "/" year. */
  parts: { type: 'year' | 'month' | 'day' | 'literal'; value: string }[];
  /** BCP 47 tag for the names of months and days. */
  tag: string;
  /** 0 is Sunday. */
  firstDay: number;
}

function dateFormat(locale: string | undefined, month: boolean): DateFormat {
  if (!locale) {
    const iso = ['year', '-', 'month', '-', 'day'].slice(0, month ? 3 : 5);
    return { tag: 'en-GB', firstDay: 1, parts: iso.map((v) => (v === '-' ? { type: 'literal', value: v } : { type: v as 'year', value: '' })) };
  }
  // The calendar picks days of the Gregorian calendar and the field takes the digits 0 to 9.
  const tag = new Intl.Locale(locale, { calendar: 'gregory', numberingSystem: 'latn' }).toString();
  const parts = new Intl.DateTimeFormat(tag, { year: 'numeric', month: '2-digit', day: month ? undefined : '2-digit' })
    .formatToParts(new Date(2026, 11, 15))
    .filter((p) => ['year', 'month', 'day', 'literal'].includes(p.type)) as DateFormat['parts'];
  return { tag, parts, firstDay: firstDayOf(locale) };
}

/** Intl gives the first day of the week in some browsers only. The regions below start on Sunday or Saturday; most others on Monday. */
export function firstDayOf(locale: string) {
  const l = new Intl.Locale(locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } };
  const info = l.getWeekInfo?.() ?? l.weekInfo;
  if (info) return info.firstDay % 7;
  const region = l.maximize().region ?? '';
  if (['US', 'CA', 'MX', 'BR', 'JP', 'KR', 'TW', 'HK', 'IN', 'ID', 'PH', 'TH', 'SG', 'IL', 'SA', 'ZA'].includes(region)) return 0;
  return ['AE', 'EG', 'IR', 'DZ', 'IQ', 'JO', 'KW', 'QA', 'SY'].includes(region) ? 6 : 1;
}

const LETTERS = { year: 'YYYY', month: 'MM', day: 'DD' };
/** The format in letters, such as "DD/MM/YYYY". */
const formatName = (f: DateFormat) => f.parts.map((p) => (p.type === 'literal' ? p.value : LETTERS[p.type])).join('');
/** Writes an ISO date, or an ISO month, in the format. */
const write = (iso: string, f: DateFormat) => {
  const [year, month, day] = iso.split('-');
  if (!year || !month) return iso;
  return f.parts.map((p) => (p.type === 'literal' ? p.value : { year, month, day: day ?? '' }[p.type])).join('');
};
/** Reads a typed date. Any character between the numbers is accepted, and so is the ISO format. */
const read = (text: string, f: DateFormat, month: boolean): string | null => {
  const t = text.trim();
  const iso = month ? `${t}-01` : t;
  if (fromIso(iso)) return t;
  const numbers = t.split(/\D+/).filter(Boolean);
  const order = f.parts.filter((p) => p.type !== 'literal').map((p) => p.type);
  if (numbers.length !== order.length) return null;
  const got = Object.fromEntries(order.map((o, i) => [o, numbers[i]])) as Record<string, string>;
  if (got.year.length !== 4) return null;
  const full = `${got.year}-${got.month.padStart(2, '0')}-${(got.day ?? '1').padStart(2, '0')}`;
  return fromIso(full) ? (month ? full.slice(0, 7) : full) : null;
};

export interface DatePickerProps {
  label: string;
  /** Simple: a field only. Single: one date with a calendar. Range: start and end dates. Month: a whole month. */
  variant?: 'simple' | 'single' | 'range' | 'month';
  /** Locale of the user, such as "id-ID". It sets how dates are written and typed, the names of months and days, and the first day of the week. Values stay ISO. */
  locale?: string;
  /** ISO date, or for a range the start date. A month is "2026-12". */
  value?: string;
  /** End date of a range. */
  endValue?: string;
  defaultValue?: string;
  defaultEndValue?: string;
  onChange?: (value: string, endValue?: string) => void;
  /** Earliest and latest allowed dates or months, ISO. */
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
  locale,
  value,
  endValue,
  defaultValue = '',
  defaultEndValue = '',
  onChange,
  min,
  max,
  helperText,
  invalidText,
  size = 'md',
  disabled = false,
  readOnly = false,
  today,
}: DatePickerProps) {
  const id = useDtId('date');
  const range = variant === 'range';
  const month = variant === 'month';
  const format = useMemo(() => dateFormat(locale, month), [locale, month]);
  const formatLetters = formatName(format);
  const helper = helperText === undefined ? `Format: ${formatLetters}` : helperText;
  const dateOf = (iso: string) => fromIso(month ? `${iso}-01` : iso);
  const [innerStart, setInnerStart] = useState(defaultValue);
  const [innerEnd, setInnerEnd] = useState(defaultEndValue);
  const start = value ?? innerStart;
  const end = endValue ?? innerEnd;
  const [startText, setStartText] = useState(write(start, format));
  const [endText, setEndText] = useState(write(end, format));
  const [error, setError] = useState<string>();
  const [open, setOpen] = useState(false);
  const [picking, setPicking] = useState<'start' | 'end'>('start');
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => setStartText(write(start, format)), [start, format]);
  useEffect(() => setEndText(write(end, format)), [end, format]);

  const todayDate = (today && fromIso(today)) || new Date();
  const minDate = min ? fromIso(month ? `${min.slice(0, 7)}-01` : min) : null;
  const maxDate = max ? fromIso(month ? `${max.slice(0, 7)}-01` : max) : null;
  const allowed = (day: Date) => {
    const d = month ? new Date(day.getFullYear(), day.getMonth(), 1) : day;
    return (!minDate || d >= minDate) && (!maxDate || d <= maxDate);
  };

  const commit = (s: string, e?: string) => {
    if (value === undefined) setInnerStart(s);
    if (range && endValue === undefined) setInnerEnd(e ?? '');
    onChange?.(s, range ? e : undefined);
  };

  const thing = month ? 'a month' : 'a date';
  const limit = (iso: string) => write(month ? iso.slice(0, 7) : iso, format);
  /** The dates as ISO, or the message for the first problem. */
  const check = (s: string, e: string): { values: string[] } | { problem: string } => {
    const values: string[] = [];
    for (const t of range ? [s, e] : [s]) {
      if (!t.trim()) {
        values.push('');
        continue;
      }
      const iso = read(t, format, month);
      if (!iso) return { problem: `Enter ${thing} as ${formatLetters}` };
      if (!allowed(dateOf(iso)!)) {
        return { problem: min && max ? `Enter ${thing} from ${limit(min)} to ${limit(max)}` : min ? `Enter ${thing} on or after ${limit(min)}` : `Enter ${thing} on or before ${limit(max!)}` };
      }
      values.push(iso);
    }
    if (range && values[0] && values[1] && values[1] < values[0]) return { problem: 'The end date must be on or after the start date' };
    return { values };
  };

  const validate = () => {
    const result = check(startText, endText);
    if ('problem' in result) {
      setError(result.problem);
      return;
    }
    setError(undefined);
    commit(result.values[0], result.values[1] ?? '');
    // A date typed in another form, such as 5/1/2027, is shown in the format of the field.
    setStartText(write(result.values[0], format));
    if (range) setEndText(write(result.values[1], format));
  };

  const select = (d: Date) => {
    const iso = month ? toIso(d).slice(0, 7) : toIso(d);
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
          placeholder={formatLetters}
          onChange={(e) => (which === 'start' ? setStartText(e.target.value) : setEndText(e.target.value))}
          onBlur={validate}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={shownError ? true : undefined}
          aria-describedby={describedBy(id, helper, shownError)}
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
      <FieldMessages id={id} helperText={helper} error={shownError} />
      {open && month && (
        <MonthDialog
          label={`Choose ${label.toLowerCase()}`}
          tag={format.tag}
          lang={locale}
          initial={dateOf(start) ?? (allowed(todayDate) ? todayDate : minDate ?? todayDate)}
          today={todayDate}
          selected={dateOf(start)}
          allowed={allowed}
          onSelect={select}
          onClose={close}
        />
      )}
      {open && !month && (
        <CalendarDialog
          tag={format.tag}
          lang={locale}
          firstDay={format.firstDay}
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

interface CalendarBaseProps {
  label: string;
  /** Locale for the names of months and days. */
  tag: string;
  /** Language of those names when it differs from the page. */
  lang?: string;
  initial: Date;
  today: Date;
  allowed: (d: Date) => boolean;
  onSelect: (d: Date) => void;
  onClose: () => void;
}

function CalendarDialog({ label, tag, lang, firstDay, initial, today, start, end, allowed, onSelect, onClose }: CalendarBaseProps & { firstDay: number; start: Date | null; end: Date | null }) {
  const [focus, setFocus] = useState(initial);
  const grid = useRef<HTMLTableElement>(null);
  const headingId = useDtId('calendar');

  useEffect(() => {
    grid.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
  }, [focus]);

  const first = new Date(focus.getFullYear(), focus.getMonth(), 1);
  const offset = (first.getDay() + 7 - firstDay) % 7;
  const gridStart = addDays(first, -offset);
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(gridStart, w * 7 + d)));
  const same = (a: Date | null, b: Date) => !!a && toIso(a) === toIso(b);
  const inRange = (d: Date) => !!start && !!end && d > start && d < end;
  const monthName = focus.toLocaleDateString(tag, { month: 'long', year: 'numeric' });
  // 4 January 1970 was a Sunday.
  const weekdays = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(1970, 0, 4 + firstDay + i);
    return { short: lang ? day.toLocaleDateString(tag, { weekday: 'short' }) : day.toLocaleDateString(tag, { weekday: 'long' }).slice(0, 2), long: day.toLocaleDateString(tag, { weekday: 'long' }) };
  });

  const onKey = (e: KeyboardEvent) => {
    const weekday = (focus.getDay() + 7 - firstDay) % 7;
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
        <span className="dt--calendar__month" id={headingId} lang={lang} aria-live="polite">
          {monthName}
        </span>
        <button type="button" className="dt--calendar__nav" aria-label="Next month" onClick={() => setFocus(addMonths(focus, 1))}>
          <ChevronRight size={16} aria-hidden />
        </button>
      </div>
      <table className="dt--calendar__grid" role="grid" aria-labelledby={headingId} lang={lang} ref={grid}>
        <thead>
          <tr>
            {weekdays.map((d) => (
              <th key={d.long} scope="col" abbr={d.long}>
                {d.short}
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
                      aria-label={d.toLocaleDateString(tag, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + (same(today, d) && !lang ? ', today' : '')}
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

function MonthDialog({ label, tag, lang, initial, today, selected, allowed, onSelect, onClose }: CalendarBaseProps & { selected: Date | null }) {
  const [focus, setFocus] = useState(new Date(initial.getFullYear(), initial.getMonth(), 1));
  const grid = useRef<HTMLDivElement>(null);
  const headingId = useDtId('calendar');
  useEffect(() => {
    grid.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
  }, [focus]);
  const year = focus.getFullYear();
  const same = (a: Date | null, m: number) => !!a && a.getFullYear() === year && a.getMonth() === m;
  const onKey = (e: KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3, PageUp: -12, PageDown: 12, Home: -focus.getMonth(), End: 11 - focus.getMonth() };
    if (e.key in moves) {
      e.preventDefault();
      setFocus(addMonths(focus, moves[e.key]));
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };
  return (
    <div className="dt--calendar" role="dialog" aria-modal="false" aria-label={label} onKeyDown={onKey}>
      <div className="dt--calendar__header">
        <button type="button" className="dt--calendar__nav" aria-label="Previous year" onClick={() => setFocus(addMonths(focus, -12))}>
          <ChevronLeft size={16} aria-hidden />
        </button>
        <span className="dt--calendar__month" id={headingId} aria-live="polite">
          {year}
        </span>
        <button type="button" className="dt--calendar__nav" aria-label="Next year" onClick={() => setFocus(addMonths(focus, 12))}>
          <ChevronRight size={16} aria-hidden />
        </button>
      </div>
      <div className="dt--calendar__months" role="grid" aria-labelledby={headingId} lang={lang} ref={grid}>
        {[0, 3, 6, 9].map((row) => (
          <div key={row} role="row">
            {[row, row + 1, row + 2].map((m) => {
              const d = new Date(year, m, 1);
              return (
                <div key={m} role="gridcell" aria-selected={same(selected, m) || undefined}>
                  <button
                    type="button"
                    tabIndex={focus.getMonth() === m ? 0 : -1}
                    className={cx('dt--calendar__day', same(selected, m) && 'dt--calendar__day--selected', same(today, m) && 'dt--calendar__day--today')}
                    aria-label={d.toLocaleDateString(tag, { month: 'long', year: 'numeric' })}
                    aria-current={same(today, m) ? 'date' : undefined}
                    disabled={!allowed(d)}
                    onClick={() => onSelect(d)}
                  >
                    {d.toLocaleDateString(tag, { month: 'short' })}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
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
