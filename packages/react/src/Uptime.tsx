import { useState, type KeyboardEvent } from 'react';
import { cx, useDtId } from './util';

// CMP-050 Uptime bar: the availability of one service or device over equal periods, such as the last 30 days.

export type UptimeStatus = 'up' | 'degraded' | 'down' | 'maintenance' | 'no-data';

export interface UptimePeriod {
  /** Such as "15 Dec" or "09:00". */
  label: string;
  status: UptimeStatus;
  /** Such as "12 min down" or "Planned database upgrade". */
  detail?: string;
}

const STATUS_NAME: Record<UptimeStatus, string> = { up: 'Up', degraded: 'Degraded', down: 'Down', maintenance: 'Maintenance', 'no-data': 'No data' };

export interface UptimeBarProps {
  /** Names what is measured, such as "checkout-sample". */
  label: string;
  /** Oldest first. */
  periods: UptimePeriod[];
  /** Uptime in percent over all periods, as the product measured it. */
  uptime: number;
  /** Such as "last 30 days". */
  rangeText: string;
  /** Target in percent, such as 99.9. Shown next to the uptime. */
  target?: number;
}

export function UptimeBar({ label, periods, uptime, rangeText, target }: UptimeBarProps) {
  const id = useDtId('uptime');
  const [active, setActive] = useState<number | null>(null);
  const counts = periods.reduce<Record<string, number>>((c, p) => ({ ...c, [p.status]: (c[p.status] ?? 0) + 1 }), {});
  const incidents = (counts.down ?? 0) + (counts.degraded ?? 0);
  const belowTarget = target !== undefined && uptime < target;
  const uptimeText = uptime >= 100 ? '100%' : `${uptime.toFixed(2)}%`;
  const summary = `${label}: ${uptimeText} uptime, ${rangeText}${target !== undefined ? `, target ${target}%` : ''}. ${
    incidents ? `Down in ${counts.down ?? 0} of ${periods.length} periods, degraded in ${counts.degraded ?? 0}.` : 'No periods down or degraded.'
  }`;
  const onKey = (e: KeyboardEvent) => {
    const last = periods.length - 1;
    const next = { ArrowRight: (active ?? -1) + 1, ArrowLeft: (active ?? last + 1) - 1, Home: 0, End: last }[e.key];
    if (next === undefined) {
      if (e.key === 'Escape') setActive(null);
      return;
    }
    e.preventDefault();
    setActive(Math.max(0, Math.min(last, next)));
  };
  const point = active === null ? null : periods[active];
  return (
    <div className="dt--uptime">
      <div className="dt--uptime__header">
        <span id={`${id}-label`} className="dt--uptime__label">
          {label}
        </span>
        <span className={cx('dt--uptime__value', belowTarget && 'dt--uptime__value--below')}>
          {uptimeText} uptime
          {target !== undefined && <span className="dt--uptime__target">{belowTarget ? `Below target ${target}%` : `Target ${target}%`}</span>}
        </span>
      </div>
      <div
        className="dt--uptime__bar"
        role="img"
        tabIndex={0}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-summary`}
        aria-roledescription="uptime bar"
        onKeyDown={onKey}
        onBlur={() => setActive(null)}
        onPointerLeave={() => setActive(null)}
      >
        {periods.map((p, i) => (
          <span key={`${p.label}-${i}`} className={cx('dt--uptime__period', `dt--uptime__period--${p.status}`, active === i && 'dt--uptime__period--active')} onPointerEnter={() => setActive(i)} />
        ))}
        {point && active !== null && (
          <span className={cx('dt--uptime__tooltip', active > periods.length / 2 && 'dt--uptime__tooltip--end')} style={{ insetInlineStart: active > periods.length / 2 ? undefined : `${(active / periods.length) * 100}%`, insetInlineEnd: active > periods.length / 2 ? `${((periods.length - active - 1) / periods.length) * 100}%` : undefined }} aria-hidden>
            <strong>{point.label}</strong>
            <span>{STATUS_NAME[point.status]}</span>
            {point.detail && <span>{point.detail}</span>}
          </span>
        )}
      </div>
      <div className="dt--uptime__axis" aria-hidden>
        <span>{periods[0]?.label}</span>
        <span>{periods[periods.length - 1]?.label}</span>
      </div>
      <p id={`${id}-summary`} className="dt--visually-hidden">
        {summary} Use the arrow keys to read each period.
      </p>
      <div className="dt--visually-hidden" aria-live="polite">
        {point ? `${point.label}: ${STATUS_NAME[point.status]}${point.detail ? `, ${point.detail}` : ''}` : ''}
      </div>
    </div>
  );
}

/** The legend for a group of uptime bars. */
export function UptimeLegend({ statuses = ['up', 'degraded', 'down', 'maintenance', 'no-data'] }: { statuses?: UptimeStatus[] }) {
  return (
    <ul className="dt--uptime__legend" aria-label="Uptime legend">
      {statuses.map((s) => (
        <li key={s}>
          <span className={cx('dt--uptime__swatch', `dt--uptime__period--${s}`)} aria-hidden />
          {STATUS_NAME[s]}
        </li>
      ))}
    </ul>
  );
}
