import { ChevronLeft, ChevronRight } from '@balxor/icons';
import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode, type RefObject } from 'react';
import { Button } from './Button';
import { usePlotWidth } from './ChartPlots';
import { ContentSwitcher } from './ContentSwitcher';
import { firstDayOf } from './Entry';
import { useDismiss } from './Overlay';
import { timeFormat } from './TimeEntry';
import { cx, useDtId } from './util';

// CMP-071 Event calendar: events on the days of a month or a week.

export type CalendarView = 'month' | 'week' | 'list';

export interface CalendarEvent {
  id: string;
  title: string;
  /** "YYYY-MM-DD" for a whole day, or "YYYY-MM-DDTHH:mm" with a time. */
  start: string;
  /** The last day, included, or the end time. Leave out for one day, or for an event without a length. */
  end?: string;
  /** The id of one of `categories`. */
  category?: string;
}

export interface CalendarCategory {
  id: string;
  label: string;
}

export interface EventCalendarProps {
  /** Names the calendar, such as "Change calendar". */
  label: string;
  events: CalendarEvent[];
  /** Kinds of events, at most five. Each has a color and stands in the legend. */
  categories?: CalendarCategory[];
  view?: CalendarView;
  defaultView?: CalendarView;
  onViewChange?: (view: CalendarView) => void;
  /** The active day, as "YYYY-MM-DD". It sets the month or the week that is shown. */
  date?: string;
  defaultDate?: string;
  onDateChange?: (date: string) => void;
  /** The current date unless given. */
  today?: string;
  /** BCP 47 tag, such as "id-ID". Sets the first day of the week, the names of months and days, and the time format. Without it: Monday, English and 24 hours. */
  locale?: string;
  selectedId?: string | null;
  onSelect?: (event: CalendarEvent) => void;
  /** Level of the heading with the month. Day headings in the list are one level lower. */
  headingLevel?: 2 | 3 | 4;
}

const DAY = 86_400_000;
/** Events of one day that a month shows before "more". */
const LANES = 3;
/** Below this width the days are too narrow for text, so the calendar becomes a list. */
const NARROW = 560;
// Days are counted in UTC, so that a change to summer time never moves an event.
const toDay = (iso: string) => Math.floor(Date.parse(`${iso.slice(0, 10)}T00:00:00Z`) / DAY);
const toIso = (day: number) => new Date(day * DAY).toISOString().slice(0, 10);
const monthOf = (day: number, add = 0) => {
  const d = new Date(day * DAY);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + add, 1) / DAY;
};
/** The same day of another month, or its last day when the month is shorter. */
const shiftMonth = (day: number, add: number) => Math.min(monthOf(day, add) + (day - monthOf(day)), monthOf(day, add + 1) - 1);
const localToday = () => {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY;
};
const color = (i: number) => `var(--dt-data-viz-categorical-${String((i % 14) + 1).padStart(2, '0')})`;

interface Placed {
  event: CalendarEvent;
  from: number;
  /** The last day, included. */
  to: number;
  /** Set when the event has a time. */
  time?: string;
  endTime?: string;
}

interface Segment extends Placed {
  lane: number;
  /** First and last day within the week. */
  first: number;
  last: number;
}

interface Week {
  start: number;
  segments: Segment[];
}

function read(event: CalendarEvent): Placed {
  const from = toDay(event.start);
  const time = event.start.length > 10 ? event.start.slice(11, 16) : undefined;
  const endTime = event.end && event.end.length > 10 ? event.end.slice(11, 16) : undefined;
  let to = event.end ? toDay(event.end) : from;
  // An event that ends at midnight does not take place on the next day.
  if (endTime === '00:00' && to > from) to -= 1;
  return { event, from, to: Math.max(from, to), time, endTime };
}

/** Earlier events first, then longer ones, then events for the whole day, then by time. */
const order = (a: Placed, b: Placed) => a.from - b.from || b.to - a.to || (a.time ?? '').localeCompare(b.time ?? '') || a.event.title.localeCompare(b.event.title);

/** Gives every event of a week a line that is free on all of its days. */
function segments(list: Placed[], weekStart: number): Segment[] {
  const taken: boolean[][] = [];
  return list
    .filter((p) => p.from < weekStart + 7 && p.to >= weekStart)
    .map((p) => {
      const first = Math.max(p.from, weekStart);
      const last = Math.min(p.to, weekStart + 6);
      const days = Array.from({ length: last - first + 1 }, (_, i) => first - weekStart + i);
      let lane = 0;
      while (days.some((d) => taken[lane]?.[d])) lane += 1;
      taken[lane] ??= [];
      for (const d of days) taken[lane][d] = true;
      return { ...p, lane, first, last };
    });
}

export function EventCalendar({ label, events, categories = [], view, defaultView = 'month', onViewChange, date, defaultDate, onDateChange, today, locale, selectedId = null, onSelect, headingLevel = 3 }: EventCalendarProps) {
  const id = useDtId('calendar');
  const now = today ? toDay(today) : localToday();
  const [ownView, setOwnView] = useState(defaultView);
  const [ownDate, setOwnDate] = useState(defaultDate);
  const [more, setMore] = useState<number | null>(null);
  const current = toDay(date ?? ownDate ?? toIso(now));
  const { ref, width } = usePlotWidth(null);
  const narrow = width < NARROW;
  const wanted = view ?? ownView;
  // A narrow calendar is a list. It still shows a month or a week.
  const asList = narrow || wanted === 'list';
  const period = wanted === 'week' ? 'week' : 'month';
  const grid = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const focusDay = useRef(false);

  const tag = locale ? new Intl.Locale(locale, { calendar: 'gregory', numberingSystem: 'latn' }).toString() : 'en-GB';
  const write = useMemo(() => {
    const make = (o: Intl.DateTimeFormatOptions) => {
      const f = new Intl.DateTimeFormat(tag, { ...o, timeZone: 'UTC' });
      return (day: number) => f.format(day * DAY);
    };
    return {
      month: make({ month: 'long', year: 'numeric' }),
      full: make({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
      date: make({ day: 'numeric', month: 'long', year: 'numeric' }),
      short: make({ weekday: 'short' }),
      weekday: make({ weekday: 'long' }),
    };
  }, [tag]);
  const clock = useMemo(() => timeFormat(locale).write, [locale]);
  const firstDay = locale ? firstDayOf(locale) : 1;
  const weekStart = (day: number) => day - ((new Date(day * DAY).getUTCDay() + 7 - firstDay) % 7);

  const from = period === 'week' ? weekStart(current) : monthOf(current);
  const to = period === 'week' ? from + 6 : monthOf(current, 1) - 1;
  const heading = period === 'month' ? write.month(current) : `${write.date(from)} to ${write.date(to)}`;
  const placed = useMemo(() => events.map(read).sort(order), [events]);
  const weeks = useMemo(() => {
    const list: Week[] = [];
    for (let start = weekStart(from); start <= to; start += 7) list.push({ start, segments: segments(placed, start) });
    return list;
  }, [placed, from, to, firstDay]); // eslint-disable-line react-hooks/exhaustive-deps
  const limit = wanted === 'week' ? Infinity : LANES;

  const go = (day: number, focus = false) => {
    focusDay.current = focus;
    setMore(null);
    setOwnDate(toIso(day));
    onDateChange?.(toIso(day));
  };
  const activeCell = () => grid.current?.querySelector<HTMLElement>('[role="gridcell"][tabindex="0"]');
  useEffect(() => {
    if (!focusDay.current) return;
    focusDay.current = false;
    activeCell()?.focus();
  });
  const step = (n: number) => (period === 'week' ? current + 7 * n : shiftMonth(current, n));
  const closeMore = (returnFocus: boolean) => {
    if (returnFocus && more !== null) grid.current?.querySelector<HTMLElement>(`[data-more="${more}"]`)?.focus();
    setMore(null);
  };
  useDismiss(more !== null, closeMore, [popup]);
  useEffect(() => {
    if (more !== null) popup.current?.focus();
  }, [more]);

  const category = (event: CalendarEvent) => {
    const i = categories.findIndex((c) => c.id === event.category);
    return i < 0 ? undefined : { label: categories[i].label, color: color(i) };
  };
  const tint = (event: CalendarEvent, more?: object) => ({ ...more, '--event-color': category(event)?.color ?? 'var(--dt-border-strong-01)' }) as CSSProperties;
  /** The part of the dates and times that the text of an event does not show. */
  const rest = (p: Placed) => {
    const parts = [];
    if (p.to > p.from) parts.push(`${write.date(p.from)} to ${write.date(p.to)}${p.endTime ? ` ${clock(p.endTime)}` : ''}`);
    else if (p.endTime) parts.push(`to ${clock(p.endTime)}`);
    const c = category(p.event);
    if (c) parts.push(c.label);
    return parts.map((t) => `, ${t}`).join('');
  };

  /** The days and the events of the grid share one stop in the tab order. Enter moves from a day to its events. */
  const entries = (day: number) => {
    const week = weeks.find((w) => day >= w.start && day < w.start + 7);
    const buttons = [...(grid.current?.querySelectorAll<HTMLElement>('button[data-entry]') ?? [])];
    const nodes = (week?.segments ?? [])
      .filter((s) => s.first <= day && s.last >= day && s.lane < limit)
      .sort((a, b) => a.lane - b.lane)
      .map((s) => buttons.find((b) => b.dataset.entry === `${week!.start}/${s.event.id}`));
    return [...nodes, grid.current?.querySelector<HTMLElement>(`[data-more="${day}"]`)].filter((n): n is HTMLElement => !!n);
  };
  const onGridKey = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (popup.current?.contains(target)) return;
    if (target.getAttribute('role') !== 'gridcell') {
      const nodes = entries(current);
      const at = nodes.indexOf(target);
      if (e.key === 'ArrowDown') nodes[Math.min(nodes.length - 1, at + 1)]?.focus();
      else if (e.key === 'ArrowUp') nodes[Math.max(0, at - 1)]?.focus();
      else if (e.key === 'Escape') activeCell()?.focus();
      else return;
      e.preventDefault();
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      entries(current)[0]?.focus();
      return;
    }
    const next = { ArrowRight: current + 1, ArrowLeft: current - 1, ArrowDown: current + 7, ArrowUp: current - 7, Home: weekStart(current), End: weekStart(current) + 6, PageDown: step(1), PageUp: step(-1) }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    go(next, true);
  };

  const Heading = `h${headingLevel}` as const;
  const DayHeading = `h${headingLevel + 1}` as 'h3' | 'h4' | 'h5';
  const entry = (p: Placed, key: string, options: { inPopup?: boolean; time?: string; className?: string; style?: object }) => {
    const props = {
      className: cx('dt--event-calendar__event', onSelect && 'dt--event-calendar__event--link', selectedId === p.event.id && 'dt--event-calendar__event--selected', options.className),
      style: tint(p.event, options.style),
      title: p.event.title,
    };
    const content = (
      <>
        {options.time && <span className="dt--event-calendar__time">{options.time}</span>} {p.event.title}
        <span className="dt--visually-hidden">{rest(p)}</span>
      </>
    );
    if (!onSelect) {
      return (
        <span key={key} {...props}>
          {content}
        </span>
      );
    }
    return (
      <button
        key={key}
        type="button"
        data-entry={key}
        tabIndex={options.inPopup ? undefined : -1}
        aria-current={selectedId === p.event.id || undefined}
        onClick={() => {
          if (options.inPopup) closeMore(true);
          onSelect(p.event);
        }}
        {...props}
      >
        {content}
      </button>
    );
  };

  const cell = (day: number, week: Week) => {
    const here = week.segments.filter((s) => s.first <= day && s.last >= day);
    const lanes = Math.min(limit, Math.max(0, ...here.map((s) => s.lane + 1)));
    const hidden = here.filter((s) => s.lane >= limit).length;
    const outside = period === 'month' && (day < from || day > to);
    const timeOn = (s: Segment) => (s.time && s.from === day ? clock(s.time) : undefined);
    return (
      <div
        key={day}
        role="gridcell"
        tabIndex={day === current ? 0 : -1}
        aria-current={day === now ? 'date' : undefined}
        className={cx('dt--event-calendar__day', outside && 'dt--event-calendar__day--outside')}
      >
        <span className={cx('dt--event-calendar__number', day === now && 'dt--event-calendar__number--today')} aria-hidden>
          {new Date(day * DAY).getUTCDate()}
        </span>
        <span className="dt--visually-hidden">
          {`${write.full(day)}, ${here.length === 1 ? '1 event' : `${here.length || 'no'} events`}`}
        </span>
        {Array.from({ length: lanes }, (_, lane) => {
          const s = here.find((x) => x.lane === lane);
          // The first day of an event in the week draws it across all of its days. The other days keep its place free.
          if (!s || s.first !== day) return <span key={lane} className="dt--event-calendar__gap" aria-hidden />;
          return entry(s, `${week.start}/${s.event.id}`, {
            time: timeOn(s),
            className: cx(s.from < s.first && 'dt--event-calendar__event--before', s.to > s.last && 'dt--event-calendar__event--after'),
            style: { '--event-days': s.last - s.first + 1 },
          });
        })}
        {hidden > 0 && (
          <button type="button" data-more={day} tabIndex={-1} className="dt--event-calendar__more" aria-haspopup="dialog" aria-expanded={more === day} onClick={() => setMore(day)}>
            {hidden} more <span className="dt--visually-hidden">on {write.date(day)}</span>
          </button>
        )}
        {more === day && (
          <DayPopup box={popup} label={write.full(day)} end={day - week.start > 3} onClose={closeMore}>
            {here.map((s) => entry(s, `popup/${s.event.id}`, { inPopup: true, time: timeOn(s) }))}
          </DayPopup>
        )}
      </div>
    );
  };

  const when = (p: Placed) => {
    if (p.to > p.from) return `${p.from < from ? `From ${write.date(p.from)} to` : 'Until'} ${write.date(p.to)}`;
    if (!p.time) return 'All day';
    return p.endTime ? `${clock(p.time)} to ${clock(p.endTime)}` : clock(p.time);
  };
  const listed = placed.filter((p) => p.from <= to && p.to >= from);
  const days = [...new Set(listed.map((p) => Math.max(p.from, from)))].sort((a, b) => a - b);
  const options: { value: CalendarView; label: string }[] = [
    { value: 'month', label: 'Month' },
    { value: 'week', label: 'Week' },
  ];
  if (!narrow) options.push({ value: 'list', label: 'List' });

  return (
    <section className="dt--event-calendar" aria-label={label}>
      <div ref={ref} className="dt--event-calendar__header">
        <div className="dt--event-calendar__move">
          <Button kind="ghost" size="sm" icon={ChevronLeft} hideLabel onClick={() => go(step(-1))}>
            {period === 'week' ? 'Previous week' : 'Previous month'}
          </Button>
          <Button kind="ghost" size="sm" icon={ChevronRight} hideLabel onClick={() => go(step(1))}>
            {period === 'week' ? 'Next week' : 'Next month'}
          </Button>
          <Button kind="ghost" size="sm" onClick={() => go(now)}>
            Today
          </Button>
        </div>
        <Heading id={`${id}-title`} className="dt--event-calendar__title" aria-live="polite">
          {heading}
        </Heading>
        <ContentSwitcher
          label="Calendar view"
          size="sm"
          value={narrow ? period : wanted}
          options={options}
          onChange={(v) => {
            setMore(null);
            setOwnView(v);
            onViewChange?.(v);
          }}
        />
      </div>
      {!asList && (
        <div ref={grid} role="grid" aria-labelledby={`${id}-title`} className={cx('dt--event-calendar__grid', period === 'week' && 'dt--event-calendar__grid--week')} onKeyDown={onGridKey}>
          <div role="row" className="dt--event-calendar__week">
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} role="columnheader" aria-label={write.weekday(weeks[0].start + i)} className="dt--event-calendar__name">
                {write.short(weeks[0].start + i)}
              </span>
            ))}
          </div>
          {weeks.map((w) => (
            <div key={w.start} role="row" className="dt--event-calendar__week">
              {Array.from({ length: 7 }, (_, i) => cell(w.start + i, w))}
            </div>
          ))}
        </div>
      )}
      {asList && listed.length === 0 && <p className="dt--event-calendar__none">No events in {period === 'month' ? heading : 'this week'}.</p>}
      {asList &&
        days.map((day) => (
          <div key={day}>
            <DayHeading id={`${id}-${day}`} className="dt--event-calendar__list-title">
              {write.full(day)}
              {day === now && ', today'}
            </DayHeading>
            <ul aria-labelledby={`${id}-${day}`} className="dt--event-calendar__list">
              {listed
                .filter((p) => Math.max(p.from, from) === day)
                .map((p) => {
                  const className = cx('dt--event-calendar__row', onSelect && 'dt--event-calendar__row--link', selectedId === p.event.id && 'dt--event-calendar__event--selected');
                  const content = (
                    <>
                      <span className="dt--event-calendar__when">{when(p)}</span> <span className="dt--event-calendar__row-title">{p.event.title}</span>{' '}
                      {category(p.event) && <span className="dt--event-calendar__category">{category(p.event)!.label}</span>}
                    </>
                  );
                  return (
                    <li key={p.event.id}>
                      {onSelect ? (
                        <button type="button" className={className} style={tint(p.event)} aria-current={selectedId === p.event.id || undefined} onClick={() => onSelect(p.event)}>
                          {content}
                        </button>
                      ) : (
                        <div className={className} style={tint(p.event)}>
                          {content}
                        </div>
                      )}
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      {categories.length > 0 && !asList && (
        <ul className="dt--event-calendar__legend" aria-label="Kinds of events">
          {categories.map((c, i) => (
            <li key={c.id} style={{ '--event-color': color(i) } as CSSProperties}>
              {c.label}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Every event of one day, when the month does not have room for all of them. */
function DayPopup({ box, label, end, onClose, children }: { box: RefObject<HTMLDivElement | null>; label: string; end: boolean; onClose: (returnFocus: boolean) => void; children: ReactNode }) {
  return (
    <div
      ref={box}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      className={cx('dt--floating dt--popover dt--event-calendar__popup', end && 'dt--floating--end')}
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return;
        e.stopPropagation();
        onClose(true);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) onClose(false);
      }}
    >
      <p className="dt--event-calendar__popup-title">{label}</p>
      {children}
    </div>
  );
}
