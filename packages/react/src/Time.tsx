import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Clock, RefreshCw } from '@balxor/icons';
import { Button } from './Button';
import { Select, TextInput } from './Fields';
import { cx, useDtId, type ControlSize } from './util';

// CMP-038 Time range picker. Times are typed as YYYY-MM-DD HH:mm in the chosen time zone.

export type TimeRange = { type: 'relative'; duration: string } | { type: 'absolute'; start: string; end: string };

export interface TimeRangePreset {
  /** A duration such as "15m", "1h", "7d". */
  duration: string;
  label: string;
}

export const DEFAULT_TIME_PRESETS: TimeRangePreset[] = [
  { duration: '15m', label: 'Last 15 minutes' },
  { duration: '1h', label: 'Last 1 hour' },
  { duration: '4h', label: 'Last 4 hours' },
  { duration: '24h', label: 'Last 24 hours' },
  { duration: '7d', label: 'Last 7 days' },
  { duration: '30d', label: 'Last 30 days' },
];

const UNIT_MS: Record<string, number> = { m: 60_000, h: 3_600_000, d: 86_400_000 };

/** Milliseconds in a duration such as "15m", "4h" or "7d". */
export function durationMs(duration: string) {
  const m = /^(\d+)([mhd])$/.exec(duration);
  if (!m) throw new Error(`Unknown duration ${duration}`);
  return Number(m[1]) * UNIT_MS[m[2]];
}

const PATTERN = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})$/;

/** Checks a time typed as YYYY-MM-DD HH:mm. */
export function isValidTime(text: string) {
  const m = PATTERN.exec(text.trim());
  if (!m) return false;
  const [y, mo, d, h, mi] = m.slice(1).map(Number);
  const date = new Date(Date.UTC(y, mo - 1, d, h, mi));
  return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d && h < 24 && mi < 60;
}

export function formatTimeRange(range: TimeRange, presets: TimeRangePreset[] = DEFAULT_TIME_PRESETS) {
  if (range.type === 'relative') return presets.find((p) => p.duration === range.duration)?.label ?? `Last ${range.duration}`;
  return `${range.start} to ${range.end}`;
}

export interface TimeRangePickerProps {
  value: TimeRange;
  onChange: (range: TimeRange) => void;
  presets?: TimeRangePreset[];
  /** Time zone names, such as "UTC" or "Asia/Jakarta". Leave out to hide the time zone select. */
  timeZones?: string[];
  timeZone?: string;
  onTimeZoneChange?: (zone: string) => void;
  /** The earliest time that has data, as YYYY-MM-DD HH:mm. */
  min?: string;
  size?: ControlSize;
  disabled?: boolean;
  /** Opens the panel on first render, for documentation. */
  defaultOpen?: boolean;
}

export function TimeRangePicker({ value, onChange, presets = DEFAULT_TIME_PRESETS, timeZones, timeZone, onTimeZoneChange, min, size = 'md', disabled = false, defaultOpen = false }: TimeRangePickerProps) {
  const id = useDtId('time-range');
  const [open, setOpen] = useState(defaultOpen);
  const [start, setStart] = useState(value.type === 'absolute' ? value.start : '');
  const [end, setEnd] = useState(value.type === 'absolute' ? value.end : '');
  const [zone, setZone] = useState(timeZone ?? timeZones?.[0] ?? '');
  const [errors, setErrors] = useState<{ start?: string; end?: string }>({});
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const close = (returnFocus: boolean) => {
    setOpen(false);
    setErrors({});
    if (returnFocus) button.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    (panel.current?.querySelector<HTMLElement>('[aria-pressed="true"]') ?? panel.current?.querySelector<HTMLElement>('button'))?.focus();
    const onDown = (e: PointerEvent) => {
      if (!panel.current?.contains(e.target as Node) && !button.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const pick = (duration: string) => {
    onChange({ type: 'relative', duration });
    if (zone && zone !== timeZone) onTimeZoneChange?.(zone);
    close(true);
  };

  const apply = () => {
    const next: typeof errors = {};
    if (!isValidTime(start)) next.start = 'Enter a start time as YYYY-MM-DD HH:mm.';
    else if (min && start < min) next.start = `Enter a start time from ${min}.`;
    if (!isValidTime(end)) next.end = 'Enter an end time as YYYY-MM-DD HH:mm.';
    else if (!next.start && end <= start) next.end = 'Enter an end time after the start time.';
    setErrors(next);
    if (next.start || next.end) {
      panel.current?.querySelector<HTMLElement>(next.start ? `#${id}-start` : `#${id}-end`)?.focus();
      return;
    }
    onChange({ type: 'absolute', start: start.trim(), end: end.trim() });
    if (zone && zone !== timeZone) onTimeZoneChange?.(zone);
    close(true);
  };

  const label = formatTimeRange(value, presets);
  const zoneLabel = timeZone ? `, ${timeZone}` : '';
  return (
    <span className="dt--time-range" onKeyDown={(e) => e.key === 'Escape' && open && (e.stopPropagation(), close(true))}>
      <button
        ref={button}
        type="button"
        className={cx('dt--time-range__trigger', `dt--size-${size}`)}
        aria-expanded={open}
        aria-controls={open ? `${id}-panel` : undefined}
        aria-label={`Time range: ${label}${zoneLabel}`}
        disabled={disabled}
        onClick={() => (open ? close(false) : setOpen(true))}
      >
        <Clock size={16} aria-hidden />
        <span className="dt--time-range__value">{label}</span>
        {timeZone && <span className="dt--time-range__zone">{timeZone}</span>}
        <ChevronDown size={16} aria-hidden className="dt--time-range__chevron" />
      </button>
      {open && (
        <div ref={panel} id={`${id}-panel`} role="dialog" aria-label="Choose a time range" className="dt--time-range__panel dt--floating">
          <div className="dt--time-range__columns">
            <div>
              <p id={`${id}-quick`} className="dt--time-range__heading">
                Quick ranges
              </p>
              <ul className="dt--time-range__presets" aria-labelledby={`${id}-quick`}>
                {presets.map((p) => (
                  <li key={p.duration}>
                    <button type="button" className="dt--time-range__preset" aria-pressed={value.type === 'relative' && value.duration === p.duration} onClick={() => pick(p.duration)}>
                      {p.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <form
              className="dt--time-range__custom"
              noValidate
              aria-labelledby={`${id}-custom`}
              onSubmit={(e) => {
                e.preventDefault();
                apply();
              }}
            >
              <p id={`${id}-custom`} className="dt--time-range__heading">
                Custom range
              </p>
              {(['start', 'end'] as const).map((which) => (
                <TextInput
                  key={which}
                  id={`${id}-${which}`}
                  label={which === 'start' ? 'Start' : 'End'}
                  size="sm"
                  value={which === 'start' ? start : end}
                  placeholder="YYYY-MM-DD HH:mm"
                  helperText="YYYY-MM-DD HH:mm, 24-hour clock"
                  invalid={!!errors[which]}
                  invalidText={errors[which]}
                  onChange={(e) => (which === 'start' ? setStart : setEnd)(e.target.value)}
                />
              ))}
              {timeZones && (
                <Select label="Time zone" size="sm" value={zone} onChange={(e) => setZone(e.target.value)}>
                  {timeZones.map((z) => (
                    <option key={z}>{z}</option>
                  ))}
                </Select>
              )}
              <div className="dt--time-range__actions">
                <Button kind="secondary" size="sm" onClick={() => close(true)}>
                  Cancel
                </Button>
                <Button kind="primary" size="sm" type="submit">
                  Apply
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </span>
  );
}

// Auto refresh, the companion control of the time range picker (CMP-038).

export interface AutoRefreshProps {
  /** Seconds between refreshes. 0 turns auto refresh off. */
  interval: number;
  onIntervalChange: (seconds: number) => void;
  onRefresh: () => void;
  intervals?: number[];
  /** Shows that a refresh is running. */
  refreshing?: boolean;
  size?: ControlSize;
}

const intervalLabel = (s: number) => (s === 0 ? 'Off' : s < 60 ? `${s} seconds` : `${s / 60} minute${s === 60 ? '' : 's'}`);

export function AutoRefresh({ interval, onIntervalChange, onRefresh, intervals = [0, 10, 30, 60, 300], refreshing = false, size = 'md' }: AutoRefreshProps) {
  const id = useDtId('auto-refresh');
  const tick = useRef(onRefresh);
  tick.current = onRefresh;
  useEffect(() => {
    if (!interval) return;
    const t = window.setInterval(() => tick.current(), interval * 1000);
    return () => window.clearInterval(t);
  }, [interval]);
  return (
    <span className={cx('dt--auto-refresh', `dt--size-${size}`)}>
      <button type="button" className={cx('dt--auto-refresh__button', refreshing && 'dt--auto-refresh__button--busy')} aria-label="Refresh now" onClick={onRefresh} disabled={refreshing}>
        <RefreshCw size={16} aria-hidden />
      </button>
      <label htmlFor={id} className="dt--visually-hidden">
        Auto refresh
      </label>
      <select id={id} className="dt--auto-refresh__select" value={interval} onChange={(e) => onIntervalChange(Number(e.target.value))}>
        {intervals.map((s) => (
          <option key={s} value={s}>
            {s === 0 ? 'Auto refresh off' : `Every ${intervalLabel(s)}`}
          </option>
        ))}
      </select>
    </span>
  );
}
