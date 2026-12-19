import { CircleX, Info, TriangleAlert, X } from '@balxor/icons';
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Button } from './Button';
import { OverflowMenu } from './Overlay';
import { CodeSnippet } from './Supporting';
import { cx, useDtId } from './util';

// CMP-046 Log viewer: a virtual list of log entries with levels, search highlights, live tail and a detail pane.

export type LogLevel = 'error' | 'warn' | 'info' | 'debug';

export interface LogEntry {
  id: string;
  /** Shown as given, such as "2026-12-16 09:12:04.211". */
  timestamp: string;
  level: LogLevel;
  /** Service, host or file that wrote the entry. */
  source?: string;
  message: string;
  /** Structured fields of the entry, shown in the detail pane. */
  fields?: Record<string, string>;
}

const LEVEL_NAME: Record<LogLevel, string> = { error: 'Error', warn: 'Warning', info: 'Info', debug: 'Debug' };
const LEVEL_ICON = { error: CircleX, warn: TriangleAlert, info: Info, debug: null } as const;

function Highlight({ text, term }: { text: string; term?: string }) {
  if (!term?.trim()) return <>{text}</>;
  const t = term.trim().toLowerCase();
  const parts: ReactNode[] = [];
  let at = 0;
  const lower = text.toLowerCase();
  for (let i = lower.indexOf(t); i >= 0; i = lower.indexOf(t, at)) {
    parts.push(text.slice(at, i), <mark key={i} className="dt--log__mark">{text.slice(i, i + t.length)}</mark>);
    at = i + t.length;
  }
  parts.push(text.slice(at));
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>;
}

export interface LogViewerProps {
  /** Names the log, such as "Logs of checkout-sample". */
  label: string;
  entries: LogEntry[];
  /** Marks this text in messages and sources, such as the current search. */
  highlight?: string;
  /** New entries arrive while the viewer is open. Adds the pause control and keeps the newest entry in view. */
  live?: boolean;
  paused?: boolean;
  onPausedChange?: (paused: boolean) => void;
  /** Adds filter actions to every field in the detail pane. */
  onFieldFilter?: (field: string, value: string, mode: 'include' | 'exclude') => void;
  /** Height of the list. */
  height?: string;
  /** Shown when there are no entries. */
  emptyText?: string;
}

const OVERSCAN = 8;

export function LogViewer({ label, entries, highlight, live = false, paused = false, onPausedChange, onFieldFilter, height = '24rem', emptyText = 'No log entries for this query and time range.' }: LogViewerProps) {
  const id = useDtId('log');
  const scroller = useRef<HTMLDivElement>(null);
  const [rowH, setRowH] = useState(32);
  const [viewH, setViewH] = useState(384);
  const [top, setTop] = useState(0);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [atEnd, setAtEnd] = useState(true);
  const [unseen, setUnseen] = useState(0);
  const focusPending = useRef(false);
  const lastCount = useRef(entries.length);

  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const probe = el.querySelector<HTMLElement>('.dt--log__row');
    if (probe && probe.offsetHeight) setRowH(probe.offsetHeight);
    if (el.clientHeight) setViewH(el.clientHeight);
  }, [entries.length > 0]);

  // Live tail: follow new entries while the newest one is in view, otherwise count them.
  useEffect(() => {
    const added = entries.length - lastCount.current;
    lastCount.current = entries.length;
    if (!live || added <= 0) return;
    if (atEnd && !paused && scroller.current) scroller.current.scrollTop = entries.length * rowH;
    else setUnseen((n) => n + added);
  }, [entries.length, live, atEnd, paused, rowH]);

  const first = Math.max(0, Math.floor(top / rowH) - OVERSCAN);
  const last = Math.min(entries.length, Math.ceil((top + viewH) / rowH) + OVERSCAN);
  const visible = entries.slice(first, last);

  useEffect(() => {
    if (!focusPending.current) return;
    focusPending.current = false;
    scroller.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.focus();
  });

  const moveTo = (i: number) => {
    const next = Math.max(0, Math.min(entries.length - 1, i));
    setActive(next);
    const el = scroller.current;
    if (el) {
      const y = next * rowH;
      if (y < el.scrollTop) el.scrollTop = y;
      else if (y + rowH > el.scrollTop + el.clientHeight) el.scrollTop = y + rowH - el.clientHeight;
      setTop(el.scrollTop);
    }
    focusPending.current = true;
  };
  const page = Math.max(1, Math.floor(viewH / rowH) - 1);
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowDown: active + 1, ArrowUp: active - 1, PageDown: active + page, PageUp: active - page, Home: 0, End: entries.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      moveTo(map[e.key]);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelected(entries[active]?.id ?? null);
    } else if (e.key === 'Escape' && selected) {
      e.preventDefault();
      setSelected(null);
    }
  };

  const entry = entries.find((e) => e.id === selected) ?? null;
  const jumpToLatest = () => {
    setUnseen(0);
    onPausedChange?.(false);
    if (scroller.current) scroller.current.scrollTop = entries.length * rowH;
  };

  return (
    <div className={cx('dt--log', entry && 'dt--log--with-detail')}>
      <div className="dt--log__main">
        {live && (
          <div className="dt--log__bar">
            <span className={cx('dt--log__live', paused && 'dt--log__live--paused')}>{paused ? 'Paused' : 'Live'}</span>
            <Button kind="ghost" size="sm" onClick={() => onPausedChange?.(!paused)}>
              {paused ? 'Resume' : 'Pause'}
            </Button>
            {unseen > 0 && (
              <Button kind="tertiary" size="sm" onClick={jumpToLatest}>
                {`${unseen} new ${unseen === 1 ? 'entry' : 'entries'}, jump to latest`}
              </Button>
            )}
          </div>
        )}
        <div
          ref={scroller}
          className="dt--log__scroller"
          style={{ blockSize: height }}
          onScroll={(e) => {
            const el = e.currentTarget;
            setTop(el.scrollTop);
            const end = el.scrollTop + el.clientHeight >= el.scrollHeight - rowH;
            setAtEnd(end);
            if (end) setUnseen(0);
          }}
        >
          {entries.length === 0 ? (
            <p className="dt--log__empty">{emptyText}</p>
          ) : (
            <div role="grid" aria-label={label} aria-describedby={`${id}-help`} aria-rowcount={entries.length} aria-colcount={4} className="dt--log__grid" style={{ blockSize: entries.length * rowH }} onKeyDown={onKey}>
              <div role="rowgroup" style={{ transform: `translateY(${first * rowH}px)` }}>
                {visible.map((e, k) => {
                  const i = first + k;
                  const Icon = LEVEL_ICON[e.level];
                  return (
                    <div
                      key={e.id}
                      role="row"
                      aria-rowindex={i + 1}
                      aria-selected={selected === e.id}
                      data-index={i}
                      tabIndex={i === active ? 0 : -1}
                      className={cx('dt--log__row', `dt--log__row--${e.level}`, selected === e.id && 'dt--log__row--selected')}
                      onClick={() => {
                        setActive(i);
                        setSelected(e.id);
                      }}
                      onFocus={() => setActive(i)}
                    >
                      <span role="gridcell" className="dt--log__time">
                        {e.timestamp}
                      </span>
                      <span role="gridcell" className="dt--log__level">
                        {Icon && <Icon size={16} aria-hidden />}
                        {LEVEL_NAME[e.level]}
                      </span>
                      <span role="gridcell" className="dt--log__source">
                        <Highlight text={e.source ?? ''} term={highlight} />
                      </span>
                      <span role="gridcell" className="dt--log__message">
                        <Highlight text={e.message} term={highlight} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        <p id={`${id}-help`} className="dt--visually-hidden">
          Use the arrow keys to move between entries and Enter to show an entry's details.
        </p>
      </div>
      {entry && (
        <section className="dt--log__detail" aria-labelledby={`${id}-detail`}>
          <header className="dt--log__detail-header">
            <h3 id={`${id}-detail`} className="dt--log__detail-title">
              Log entry details
            </h3>
            <button type="button" className="dt--log__close" aria-label="Close log entry details" onClick={() => setSelected(null)}>
              <X size={16} aria-hidden />
            </button>
          </header>
          <p className="dt--log__detail-message">{entry.message}</p>
          <dl className="dt--log__fields">
            {[
              ['timestamp', entry.timestamp],
              ['level', LEVEL_NAME[entry.level]],
              ...(entry.source ? [['source', entry.source]] : []),
              ...Object.entries(entry.fields ?? {}),
            ].map(([k, v]) => (
              <div key={k} className="dt--log__field">
                <dt>{k}</dt>
                <dd>
                  <span className="dt--log__field-value">{v}</span>
                  {onFieldFilter && k !== 'timestamp' && (
                    <OverflowMenu
                      label={`Filter by ${k}`}
                      size="sm"
                      items={[
                        { label: `Filter for ${v}`, onSelect: () => onFieldFilter(k, v, 'include') },
                        { label: `Filter out ${v}`, onSelect: () => onFieldFilter(k, v, 'exclude') },
                      ]}
                    />
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <CodeSnippet type="multi" label="Raw log entry" maxCollapsedLines={8}>
            {JSON.stringify({ timestamp: entry.timestamp, level: entry.level, source: entry.source, message: entry.message, ...entry.fields }, null, 2)}
          </CodeSnippet>
        </section>
      )}
    </div>
  );
}
