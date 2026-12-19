import { ChevronDown, ChevronRight, CircleCheck, CircleX, Diamond, TriangleAlert } from '@balxor/icons';
import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { cx, useDtId } from './util';

// CMP-057 Gantt schedule: tasks with their dates on a shared calendar axis.

export type ScheduleStatus = 'on-track' | 'at-risk' | 'late' | 'done';

export interface ScheduleTask {
  id: string;
  /** The task group it belongs to. */
  parentId?: string;
  name: string;
  /** First day, as YYYY-MM-DD. A group takes its dates from its tasks. */
  start?: string;
  /** Last day, included, as YYYY-MM-DD. Leave out for a milestone or a task of one day. */
  end?: string;
  milestone?: boolean;
  /** Percent done. */
  progress?: number;
  status?: ScheduleStatus;
  /** Ids of the tasks that must end before this one starts. */
  dependsOn?: string[];
}

export interface ScheduleProps {
  /** Names the schedule, such as "Maintenance schedule, December 2026". */
  label: string;
  tasks: ScheduleTask[];
  scale?: 'day' | 'week' | 'month';
  /** Draws the line for today, as YYYY-MM-DD. The current date unless given. */
  today?: string;
  selectedId?: string | null;
  onSelect?: (task: ScheduleTask) => void;
}

const DAY = 86_400_000;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// Days are counted in UTC, so that a change to summer time never moves a bar.
const toDay = (iso: string) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / DAY);
const date = (day: number) => new Date(day * DAY);
const short = (day: number, year = false) => `${date(day).getUTCDate()} ${MONTHS[date(day).getUTCMonth()].slice(0, 3)}${year ? ` ${date(day).getUTCFullYear()}` : ''}`;
const monday = (day: number) => day - ((date(day).getUTCDay() + 6) % 7);
const monthStart = (day: number, add = 0) => Date.UTC(date(day).getUTCFullYear(), date(day).getUTCMonth() + add, 1) / DAY;
const localToday = () => {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY;
};

const STATUS = {
  'on-track': { word: 'On track', icon: undefined },
  'at-risk': { word: 'At risk', icon: TriangleAlert },
  late: { word: 'Late', icon: CircleX },
  done: { word: 'Done', icon: CircleCheck },
} as const;

interface Row {
  task: ScheduleTask;
  depth: number;
  group: boolean;
  start: number;
  /** The day after the last day. */
  end: number;
}

interface Tick {
  from: number;
  to: number;
  label: string;
}

export function Schedule({ label, tasks, scale = 'week', today, selectedId = null, onSelect }: ScheduleProps) {
  const id = useDtId('schedule');
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [active, setActive] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const focusPending = useRef(false);
  const now = today ? toDay(today) : localToday();

  const { children, dates } = useMemo(() => {
    const ids = new Set(tasks.map((t) => t.id));
    const children = new Map<string | undefined, ScheduleTask[]>();
    for (const t of tasks) {
      const key = t.parentId && ids.has(t.parentId) ? t.parentId : undefined;
      children.set(key, [...(children.get(key) ?? []), t]);
    }
    const dates = new Map<string, [number, number]>();
    const measure = (t: ScheduleTask): [number, number] => {
      const own = children.get(t.id);
      const start = toDay(t.start ?? '1970-01-01');
      const range: [number, number] = own
        ? own.map(measure).reduce((a, b) => [Math.min(a[0], b[0]), Math.max(a[1], b[1])])
        : [start, (t.milestone || !t.end ? start : toDay(t.end)) + 1];
      dates.set(t.id, range);
      return range;
    };
    (children.get(undefined) ?? []).forEach(measure);
    return { children, dates };
  }, [tasks]);

  const rows = useMemo(() => {
    const out: Row[] = [];
    const walk = (parent: string | undefined, depth: number) => {
      for (const t of children.get(parent) ?? []) {
        const [start, end] = dates.get(t.id)!;
        out.push({ task: t, depth, group: children.has(t.id), start, end });
        if (!collapsed.has(t.id)) walk(t.id, depth + 1);
      }
    };
    walk(undefined, 0);
    return out;
  }, [children, dates, collapsed]);

  const { from, days, major, minor } = useMemo(() => {
    const all = [...dates.values()];
    const first = all.length ? Math.min(...all.map((d) => d[0])) : now;
    const last = all.length ? Math.max(...all.map((d) => d[1])) : now + 1;
    const from = scale === 'month' ? monthStart(first) : monday(first);
    const to = scale === 'month' ? monthStart(last - 1, 1) : monday(last - 1) + 7;
    const ticks = (next: (day: number) => number, text: (day: number) => string) => {
      const out: Tick[] = [];
      for (let d = from; d < to; d = next(d)) out.push({ from: d, to: Math.min(next(d), to), label: text(d) });
      return out;
    };
    const month = (d: number) => monthStart(d, 1);
    const monthName = (d: number) => `${MONTHS[date(d).getUTCMonth()]} ${date(d).getUTCFullYear()}`;
    return {
      from,
      days: to - from,
      major: scale === 'month' ? ticks((d) => Date.UTC(date(d).getUTCFullYear() + 1, 0, 1) / DAY, (d) => String(date(d).getUTCFullYear())) : ticks(month, monthName),
      minor: scale === 'month' ? ticks(month, (d) => MONTHS[date(d).getUTCMonth()].slice(0, 3)) : scale === 'week' ? ticks((d) => d + 7, (d) => short(d)) : ticks((d) => d + 1, (d) => String(date(d).getUTCDate())),
    };
  }, [dates, scale, now]);
  const at = (day: number) => `${((day - from) / days) * 100}%`;
  const span = (a: number, b: number) => ({ insetInlineStart: at(a), inlineSize: `${((b - a) / days) * 100}%` });
  const showToday = now >= from && now < from + days;
  const names = new Map(tasks.map((t) => [t.id, t.name]));
  const late = tasks.filter((t) => t.status === 'late').length;
  const atRisk = tasks.filter((t) => t.status === 'at-risk').length;
  const leaves = tasks.filter((t) => !children.has(t.id)).length;

  const first = Math.min(...[...dates.values()].map((d) => d[0]));
  const last = Math.max(...[...dates.values()].map((d) => d[1])) - 1;

  const reveal = (index: number) => {
    const row = grid.current?.querySelector<HTMLElement>(`[data-index="${index}"]`);
    row?.focus({ preventScroll: true });
    row?.querySelector<HTMLElement>('[data-mark]')?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  };
  useEffect(() => {
    if (active >= rows.length) setActive(Math.max(0, rows.length - 1));
  }, [rows.length, active]);
  useEffect(() => {
    if (!focusPending.current) return;
    focusPending.current = false;
    reveal(active);
  });

  const toggle = (taskId: string, open?: boolean) =>
    setCollapsed((c) => {
      const next = new Set(c);
      if (open ?? next.has(taskId)) next.delete(taskId);
      else next.add(taskId);
      return next;
    });
  const moveTo = (i: number) => {
    const next = Math.max(0, Math.min(rows.length - 1, i));
    if (next === active) return reveal(next);
    focusPending.current = true;
    setActive(next);
  };
  const onKey = (e: KeyboardEvent) => {
    const row = rows[active];
    if (!row) return;
    const expanded = row.group && !collapsed.has(row.task.id);
    switch (e.key) {
      case 'ArrowDown':
        moveTo(active + 1);
        break;
      case 'ArrowUp':
        moveTo(active - 1);
        break;
      case 'Home':
        moveTo(0);
        break;
      case 'End':
        moveTo(rows.length - 1);
        break;
      case 'ArrowRight':
        if (row.group && !expanded) toggle(row.task.id, true);
        else if (expanded) moveTo(active + 1);
        break;
      case 'ArrowLeft':
        if (expanded) toggle(row.task.id, false);
        else {
          const parent = rows.findIndex((r) => r.task.id === row.task.parentId);
          if (parent >= 0) moveTo(parent);
        }
        break;
      case 'Enter':
      case ' ':
        onSelect?.(row.task);
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  // Lines from the end of a task to the start of the one that waits for it, drawn only while both rows are shown.
  const index = new Map(rows.map((r, i) => [r.task.id, i]));
  const links = rows.flatMap((r, i) =>
    (r.task.dependsOn ?? []).flatMap((source) => {
      const s = index.get(source);
      if (s === undefined) return [];
      const a = rows[s];
      const gap = days / 120;
      const x1 = (a.task.milestone ? a.start + 0.5 : a.end) - from;
      const x2 = r.start + (r.task.milestone ? 0.5 : 0) - from;
      const [y1, y2] = [s + 0.5, i + 0.5];
      const between = i > s ? i : i + 1;
      const path = x2 - x1 >= gap * 2 ? `M${x1} ${y1}H${x2 - gap}V${y2}H${x2}` : `M${x1} ${y1}h${gap}V${between}H${x2 - gap}V${y2}H${x2}`;
      return [{ key: `${source}-${r.task.id}`, path }];
    }),
  );

  return (
    <div className={cx('dt--schedule', `dt--schedule--${scale}`)} style={{ '--dt-schedule-days': days } as CSSProperties}>
      <p id={`${id}-summary`} className="dt--schedule__summary">
        {`${leaves} ${leaves === 1 ? 'task' : 'tasks'}, ${dates.size ? `${short(first, date(first).getUTCFullYear() !== date(last).getUTCFullYear())} to ${short(last, true)}` : 'no dates'}${late ? `, ${late} late` : ''}${atRisk ? `, ${atRisk} at risk` : ''}${showToday ? `. Today is ${short(now)}.` : ''}`}
      </p>
      <div ref={grid} role="treegrid" aria-label={label} aria-describedby={`${id}-summary`} aria-rowcount={rows.length + 1} aria-colcount={3} className="dt--schedule__grid" onKeyDown={onKey}>
        <div role="row" className="dt--schedule__head">
          <span role="columnheader" className="dt--schedule__name">
            Task
          </span>
          <span role="columnheader" className="dt--schedule__dates">
            Dates
          </span>
          <span role="columnheader" className="dt--schedule__axis">
            <span className="dt--visually-hidden">Calendar</span>
            {[major, minor].map((ticks, level) => (
              <span key={level} className={cx('dt--schedule__ticks', level === 0 && 'dt--schedule__ticks--major')} aria-hidden>
                {ticks.map((t) => (
                  <span key={t.from} className={cx('dt--schedule__tick', level === 1 && now >= t.from && now < t.to && 'dt--schedule__tick--today')} style={span(t.from, t.to)}>
                    <span>{t.label}</span>
                  </span>
                ))}
              </span>
            ))}
          </span>
        </div>
        <div role="rowgroup" className="dt--schedule__body">
          <div className="dt--schedule__backdrop" role="presentation" aria-hidden>
            {minor.map((t) => (
              <span key={t.from} className={cx('dt--schedule__column', scale === 'day' && date(t.from).getUTCDay() % 6 === 0 && 'dt--schedule__column--weekend')} style={span(t.from, t.to)} />
            ))}
            {links.length > 0 && (
              <svg viewBox={`0 0 ${days} ${rows.length}`} preserveAspectRatio="none" className="dt--schedule__links">
                {links.map((l) => (
                  <path key={l.key} d={l.path} vectorEffect="non-scaling-stroke" />
                ))}
              </svg>
            )}
            {showToday && <span className="dt--schedule__today" style={{ insetInlineStart: at(now + 0.5) }} />}
          </div>
          {rows.map((r, i) => {
            const t = r.task;
            const expanded = r.group ? !collapsed.has(t.id) : undefined;
            const status = t.status ? STATUS[t.status] : undefined;
            const selected = selectedId === t.id;
            const oneDay = r.end - r.start === 1;
            const facts = [
              t.milestone && 'Milestone',
              status?.word,
              t.progress !== undefined && `${t.progress}% done`,
              t.dependsOn?.length && `Starts after ${t.dependsOn.map((d) => names.get(d) ?? d).join(', ')}`,
            ].filter(Boolean);
            return (
              <div
                key={t.id}
                role="row"
                data-index={i}
                aria-level={r.depth + 1}
                aria-expanded={expanded}
                aria-selected={selected}
                tabIndex={i === active ? 0 : -1}
                className={cx('dt--schedule__row', selected && 'dt--schedule__row--selected', r.group && 'dt--schedule__row--group')}
                onClick={() => {
                  setActive(i);
                  onSelect?.(t);
                }}
                onFocus={() => setActive(i)}
              >
                <span role="gridcell" className="dt--schedule__name" style={{ paddingInlineStart: `calc(var(--dt-spacing-03) + ${r.depth} * var(--dt-spacing-05))` }}>
                  {r.group ? (
                    <button
                      type="button"
                      tabIndex={-1}
                      className="dt--schedule__toggle"
                      aria-label={expanded ? `Collapse ${t.name}` : `Expand ${t.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle(t.id);
                      }}
                    >
                      {expanded ? <ChevronDown size={16} aria-hidden /> : <ChevronRight size={16} aria-hidden />}
                    </button>
                  ) : (
                    <span className="dt--schedule__toggle-space" />
                  )}
                  <span className="dt--schedule__text" title={t.name}>
                    {t.name}
                  </span>
                  {status?.icon && (
                    <span className={`dt--schedule__status dt--schedule__status--${t.status}`}>
                      <status.icon size={16} aria-hidden />
                    </span>
                  )}
                </span>
                <span role="gridcell" className="dt--schedule__dates">
                  {oneDay ? short(r.start) : `${short(r.start)} to ${short(r.end - 1)}`}
                </span>
                <span role="gridcell" className="dt--schedule__timeline">
                  <span className="dt--visually-hidden">{facts.join(', ')}</span>
                  {t.milestone ? (
                    <span data-mark className={cx('dt--schedule__milestone', t.status && `dt--schedule__mark--${t.status}`)} style={{ insetInlineStart: at(r.start + 0.5) }} aria-hidden>
                      <Diamond size={16} />
                    </span>
                  ) : (
                    <span data-mark className={cx('dt--schedule__bar', r.group && 'dt--schedule__bar--group', t.status && `dt--schedule__mark--${t.status}`)} style={span(r.start, r.end)} aria-hidden>
                      {!r.group && <span className="dt--schedule__progress" style={{ inlineSize: `${t.progress ?? 100}%` }} />}
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
