import { ChevronDown, ChevronRight, CircleX } from '@balxor/icons';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { cx, useDtId } from './util';

// CMP-047 Trace waterfall: the spans of one distributed trace on a shared time axis.

export interface TraceSpan {
  id: string;
  parentId?: string;
  /** Operation name, such as "GET /api/orders". */
  name: string;
  service: string;
  /** Milliseconds from the start of the trace. */
  start: number;
  /** Milliseconds. */
  duration: number;
  status?: 'ok' | 'error';
}

export const formatDuration = (ms: number) => (ms === 0 ? '0 ms' : ms >= 1000 ? `${(ms / 1000).toFixed(ms >= 10000 ? 0 : 2)} s` : ms >= 10 ? `${Math.round(ms)} ms` : `${ms.toFixed(1)} ms`);

interface Row {
  span: TraceSpan;
  depth: number;
  hasChildren: boolean;
}

export interface TraceWaterfallProps {
  /** Names the trace, such as "Trace of POST /api/orders". */
  label: string;
  spans: TraceSpan[];
  selectedId?: string | null;
  onSelect?: (span: TraceSpan) => void;
  /** Services in the order their colors are given; other services follow. Keeps colors the same across a page. */
  services?: string[];
}

export function TraceWaterfall({ label, spans, selectedId = null, onSelect, services = [] }: TraceWaterfallProps) {
  const id = useDtId('trace');
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [active, setActive] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const focusPending = useRef(false);

  const children = useMemo(() => {
    const map = new Map<string | undefined, TraceSpan[]>();
    const ids = new Set(spans.map((s) => s.id));
    for (const s of spans) {
      const key = s.parentId && ids.has(s.parentId) ? s.parentId : undefined;
      map.set(key, [...(map.get(key) ?? []), s]);
    }
    for (const list of map.values()) list.sort((a, b) => a.start - b.start);
    return map;
  }, [spans]);
  const rows = useMemo(() => {
    const out: Row[] = [];
    const walk = (parent: string | undefined, depth: number) => {
      for (const s of children.get(parent) ?? []) {
        const kids = children.get(s.id) ?? [];
        out.push({ span: s, depth, hasChildren: kids.length > 0 });
        if (!collapsed.has(s.id)) walk(s.id, depth + 1);
      }
    };
    walk(undefined, 0);
    return out;
  }, [children, collapsed]);
  const serviceOrder = useMemo(() => {
    const list = [...services];
    for (const s of spans) if (!list.includes(s.service)) list.push(s.service);
    return list;
  }, [spans, services]);
  const color = (service: string) => `var(--dt-data-viz-categorical-${String((serviceOrder.indexOf(service) % 14) + 1).padStart(2, '0')})`;
  const total = Math.max(1, ...spans.map((s) => s.start + s.duration));
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * total);
  const errors = spans.filter((s) => s.status === 'error').length;

  useEffect(() => {
    if (active >= rows.length) setActive(Math.max(0, rows.length - 1));
  }, [rows.length, active]);
  useEffect(() => {
    if (!focusPending.current) return;
    focusPending.current = false;
    grid.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.focus();
  });

  const toggle = (spanId: string, open?: boolean) =>
    setCollapsed((c) => {
      const next = new Set(c);
      if (open ?? next.has(spanId)) next.delete(spanId);
      else next.add(spanId);
      return next;
    });
  const moveTo = (i: number) => {
    setActive(Math.max(0, Math.min(rows.length - 1, i)));
    focusPending.current = true;
  };
  const onKey = (e: KeyboardEvent) => {
    const row = rows[active];
    if (!row) return;
    const expanded = row.hasChildren && !collapsed.has(row.span.id);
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
        if (row.hasChildren && !expanded) toggle(row.span.id, true);
        else if (expanded) moveTo(active + 1);
        break;
      case 'ArrowLeft':
        if (expanded) toggle(row.span.id, false);
        else {
          const parent = rows.findIndex((r) => r.span.id === row.span.parentId);
          if (parent >= 0) moveTo(parent);
        }
        break;
      case 'Enter':
      case ' ':
        onSelect?.(row.span);
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  return (
    <div className="dt--trace">
      <p id={`${id}-summary`} className="dt--trace__summary">
        {`${spans.length} spans, ${serviceOrder.length} services, ${formatDuration(total)}${errors ? `, ${errors} ${errors === 1 ? 'error' : 'errors'}` : ''}`}
      </p>
      <div ref={grid} role="treegrid" aria-label={label} aria-describedby={`${id}-summary`} aria-rowcount={rows.length} aria-colcount={3} className="dt--trace__grid" onKeyDown={onKey}>
        <div role="row" className="dt--trace__head">
          <span role="columnheader" className="dt--trace__head-name">
            Span
          </span>
          <span role="columnheader" className="dt--trace__axis">
            <span className="dt--visually-hidden">Timeline</span>
            {ticks.map((t, i) => (
              <span key={i} className="dt--trace__tick" style={{ insetInlineStart: `${(t / total) * 100}%` }} aria-hidden>
                {formatDuration(t)}
              </span>
            ))}
          </span>
          <span role="columnheader" className="dt--trace__head-duration">
            Duration
          </span>
        </div>
        {rows.map((r, i) => {
          const s = r.span;
          const expanded = r.hasChildren ? !collapsed.has(s.id) : undefined;
          const left = (s.start / total) * 100;
          const width = Math.max((s.duration / total) * 100, 0.4);
          return (
            <div
              key={s.id}
              role="row"
              data-index={i}
              aria-level={r.depth + 1}
              aria-expanded={expanded}
              aria-selected={selectedId === s.id}
              tabIndex={i === active ? 0 : -1}
              className={cx('dt--trace__row', selectedId === s.id && 'dt--trace__row--selected', s.status === 'error' && 'dt--trace__row--error')}
              onClick={() => {
                setActive(i);
                onSelect?.(s);
              }}
              onFocus={() => setActive(i)}
            >
              <span role="gridcell" className="dt--trace__name" style={{ paddingInlineStart: `calc(${r.depth} * var(--dt-spacing-05))` }}>
                {r.hasChildren ? (
                  <button
                    type="button"
                    tabIndex={-1}
                    className="dt--trace__toggle"
                    aria-label={expanded ? `Collapse ${s.name}` : `Expand ${s.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(s.id);
                    }}
                  >
                    {expanded ? <ChevronDown size={16} aria-hidden /> : <ChevronRight size={16} aria-hidden />}
                  </button>
                ) : (
                  <span className="dt--trace__toggle-space" />
                )}
                <span className="dt--trace__swatch" style={{ background: color(s.service) }} aria-hidden />
                <span className="dt--trace__text">
                  <span className="dt--trace__service">{s.service}</span>
                  <span className="dt--trace__op">{s.name}</span>
                </span>
                {s.status === 'error' && (
                  <span className="dt--trace__error">
                    <CircleX size={16} aria-hidden />
                    <span className="dt--visually-hidden">Error</span>
                  </span>
                )}
              </span>
              <span role="gridcell" className="dt--trace__timeline">
                <span className="dt--visually-hidden">{`Starts at ${formatDuration(s.start)}`}</span>
                <span className="dt--trace__bar" style={{ insetInlineStart: `${left}%`, inlineSize: `${width}%`, background: color(s.service) }} aria-hidden />
              </span>
              <span role="gridcell" className="dt--trace__duration">
                {formatDuration(s.duration)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
