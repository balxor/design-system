import { ChevronDown, CircleCheck, CircleX, Info, TriangleAlert } from '@balxor/icons';
import { useState, type ReactNode } from 'react';
import type { StatusKind } from './Display';
import { cx, useDtId } from './util';

// CMP-056 Event timeline: what happened to one object, in order.

export interface TimelineEvent {
  id: string;
  /** Such as "Host isolated". */
  title: ReactNode;
  /** The time as shown, such as "09:14". */
  time: string;
  /** The same time for machines, such as "2026-12-15T09:14+07:00". */
  dateTime?: string;
  /** The day as shown, such as "15 December 2026". Events of one day stand under one heading. */
  day?: string;
  /** Who or what did it. */
  actor?: string;
  /** Adds an icon and a word. Leave out for events without a result. */
  status?: StatusKind;
  description?: ReactNode;
  /** Longer content behind a button. */
  details?: ReactNode;
}

export interface EventTimelineProps {
  /** Names the timeline, such as "History of incident INC-0042". */
  label: string;
  /** In the order they are shown. */
  events: TimelineEvent[];
  /** Level of the day headings. */
  headingLevel?: 2 | 3 | 4;
}

const ICON = { error: CircleX, warning: TriangleAlert, success: CircleCheck, info: Info } as const;
const WORD = { error: 'Error', warning: 'Warning', success: 'Success', info: 'Information' } as const;

function Event({ event }: { event: TimelineEvent }) {
  const id = useDtId('event');
  const [open, setOpen] = useState(false);
  const status = event.status && event.status !== 'neutral' ? event.status : undefined;
  const Icon = status && ICON[status];
  return (
    <li className="dt--timeline__event">
      <span className={cx('dt--timeline__marker', status && `dt--timeline__marker--${status}`)}>
        {Icon && status ? (
          <>
            <Icon size={16} aria-hidden />
            <span className="dt--visually-hidden">{WORD[status]}</span>
          </>
        ) : (
          <span className="dt--timeline__dot" aria-hidden />
        )}
      </span>
      <div className="dt--timeline__content">
        <div className="dt--timeline__line">
          <span id={`${id}-title`} className="dt--timeline__title">
            {event.title}
          </span>
          <span className="dt--timeline__meta">
            <time dateTime={event.dateTime}>{event.time}</time>
            {event.actor && <span>{event.actor}</span>}
          </span>
        </div>
        {event.description && <div className="dt--timeline__description">{event.description}</div>}
        {event.details && (
          <>
            <button type="button" id={`${id}-toggle`} className="dt--timeline__toggle" aria-expanded={open} aria-controls={`${id}-details`} aria-labelledby={`${id}-toggle ${id}-title`} onClick={() => setOpen(!open)}>
              {open ? 'Hide details' : 'Show details'}
              <ChevronDown size={16} aria-hidden />
            </button>
            <div id={`${id}-details`} className="dt--timeline__details" hidden={!open}>
              {event.details}
            </div>
          </>
        )}
      </div>
    </li>
  );
}

export function EventTimeline({ label, events, headingLevel = 3 }: EventTimelineProps) {
  const id = useDtId('timeline');
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';
  const days: Array<{ day?: string; events: TimelineEvent[] }> = [];
  for (const e of events) {
    const last = days[days.length - 1];
    if (last && last.day === e.day) last.events.push(e);
    else days.push({ day: e.day, events: [e] });
  }
  return (
    <div className="dt--timeline" role="group" aria-label={label}>
      {days.map((d, i) => (
        <div key={`${d.day}-${i}`}>
          {d.day && (
            <Heading id={`${id}-day-${i}`} className="dt--timeline__day">
              {d.day}
            </Heading>
          )}
          <ol className="dt--timeline__list" aria-labelledby={d.day ? `${id}-day-${i}` : undefined} aria-label={d.day ? undefined : label}>
            {d.events.map((e) => (
              <Event key={e.id} event={e} />
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
