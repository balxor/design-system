import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Button } from './Button';
import { DataTable, type DataTableHeader } from './DataTable';
import { SkeletonText } from './Loading';
import { cx, useDtId } from './util';

// CMP-036 Chart: line and bar charts that follow FND-008. Drawn in SVG with DTrust tokens.

export interface ChartSeries {
  name: string;
  /** One value per category. `null` is a missing value, shown as a gap and never interpolated (FND-008). */
  values: Array<number | null>;
}

export interface ChartThreshold {
  value: number;
  /** Names the limit, such as "SLO 300 ms". */
  label: string;
  kind?: 'warning' | 'error';
}

export interface ChartAnnotation {
  /** Index of the category where the event happened. */
  index: number;
  /** Names the event, such as "Deploy 4.2.0". */
  label: string;
}

export type ChartType = 'line' | 'step' | 'area' | 'stacked-area' | 'bar' | 'stacked-bar' | 'histogram';

export interface ChartProps {
  /** Line and step for change over time, area when the volume matters, stacked types for parts of a total, histogram for a distribution (FND-008). */
  type: ChartType;
  /** States the insight or the question, such as "Critical alerts peaked at 09:00". */
  title: string;
  /** Unit, time range and source, when the title does not give them. */
  subtitle?: string;
  /** One sentence on what the chart shows, read by assistive technology (FND-008). */
  summary: string;
  /** Labels of the horizontal axis, in order. */
  categories: string[];
  series: ChartSeries[];
  /** Name and unit of the measure, such as "Alerts". */
  valueTitle?: string;
  headingLevel?: 2 | 3 | 4;
  /** Height of the plot in pixels. */
  height?: number;
  formatValue?: (value: number) => string;
  loading?: boolean;
  className?: string;
  /** Limits drawn as labeled dashed lines, such as an SLO. */
  thresholds?: ChartThreshold[];
  /** Events marked on the horizontal axis, such as deploys or incidents. */
  annotations?: ChartAnnotation[];
  /** The highlighted category. Set it with onActiveChange to share one crosshair across the charts of a dashboard. */
  activeIndex?: number | null;
  onActiveChange?: (index: number | null) => void;
  /** Lets the user select a span of categories by dragging, or with Shift and the arrow keys then Enter. */
  onZoom?: (start: number, end: number) => void;
  /** Hides the title visually when a widget (CMP-044) already shows it. The title still names the chart for assistive technology. */
  titleHidden?: boolean;
}

const MARGIN = { top: 8, right: 16, bottom: 28, left: 48 };
const DASH = ['', '6 3', '2 3', '8 3 2 3'];

function niceStep(max: number, ticks: number) {
  const raw = Math.max(max, 1) / ticks;
  const power = 10 ** Math.floor(Math.log10(raw));
  const unit = [1, 2, 2.5, 5, 10].find((m) => m * power >= raw) ?? 10;
  return unit * power;
}

const defaultFormat = (n: number) => n.toLocaleString();

export function Chart({
  type,
  title,
  subtitle,
  summary,
  categories,
  series,
  valueTitle,
  headingLevel = 3,
  height = 240,
  formatValue = defaultFormat,
  loading = false,
  className,
  thresholds = [],
  annotations = [],
  activeIndex,
  onActiveChange,
  onZoom,
  titleHidden = false,
}: ChartProps) {
  const id = useDtId('chart');
  const wrap = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const [innerActive, setInnerActive] = useState<number | null>(null);
  const active = activeIndex !== undefined ? activeIndex : innerActive;
  const setActive = (i: number | null) => {
    if (activeIndex === undefined) setInnerActive(i);
    onActiveChange?.(i);
  };
  const [selection, setSelection] = useState<[number, number] | null>(null);
  const dragging = useRef(false);
  const stacked = type === 'stacked-area' || type === 'stacked-bar';
  const isBar = type === 'bar' || type === 'stacked-bar' || type === 'histogram';
  const [only, setOnly] = useState<string | null>(null);
  const [dimmed, setDimmed] = useState<string | null>(null);
  const [asTable, setAsTable] = useState(false);
  const Heading = `h${headingLevel}` as const;

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(240, Math.floor(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [asTable, loading]);

  const visible = only ? series.filter((s) => s.name === only) : series;
  const totals = categories.map((_, i) => visible.reduce((sum, s) => sum + (s.values[i] ?? 0), 0));
  const max = Math.max(
    0,
    ...(stacked ? totals : visible.flatMap((s) => s.values.filter((v): v is number => v !== null))),
    ...thresholds.map((t) => t.value),
  );
  const step = niceStep(max, 4);
  const top = Math.max(step, Math.ceil(max / step) * step);
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);

  const plotW = width - MARGIN.left - MARGIN.right;
  const plotH = height - MARGIN.top - MARGIN.bottom;
  const band = plotW / Math.max(categories.length, 1);
  const xCenter = (i: number) => MARGIN.left + band * i + band / 2;
  const y = (v: number) => MARGIN.top + plotH - (v / top) * plotH;
  const labelEvery = Math.max(1, Math.ceil((categories.length * 56) / plotW));

  const colorIndex = (name: string) => series.findIndex((s) => s.name === name);
  const color = (name: string) => `var(--dt-data-viz-categorical-${String(colorIndex(name) + 1).padStart(2, '0')})`;

  const eventsAt = (i: number) => annotations.filter((a) => a.index === i).map((a) => a.label);
  const tooltip =
    active === null || active >= categories.length
      ? ''
      : `${categories[active]}: ${visible.map((s) => `${s.name} ${s.values[active] === null ? 'no data' : formatValue(s.values[active] as number)}`).join(', ')}${
          stacked && visible.length > 1 ? `, total ${formatValue(totals[active])}` : ''
        }${eventsAt(active).length ? `. ${eventsAt(active).join(', ')}` : ''}`;

  useEffect(() => {
    if (active !== null && active >= categories.length) setActive(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, categories.length]);

  const onKey = (e: KeyboardEvent) => {
    const last = categories.length - 1;
    if (onZoom && e.key === 'Enter' && selection) {
      e.preventDefault();
      onZoom(Math.min(...selection), Math.max(...selection));
      setSelection(null);
      return;
    }
    const next = { ArrowRight: (active ?? -1) + 1, ArrowLeft: (active ?? last + 1) - 1, Home: 0, End: last }[e.key];
    if (next === undefined) {
      if (e.key === 'Escape') {
        setActive(null);
        setSelection(null);
      }
      return;
    }
    e.preventDefault();
    const to = Math.min(last, Math.max(0, next));
    if (onZoom && e.shiftKey) setSelection([selection?.[0] ?? active ?? to, to]);
    else setSelection(null);
    setActive(to);
  };

  const indexAt = (e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const i = Math.floor((e.clientX - rect.left - MARGIN.left) / band);
    return i >= 0 && i < categories.length ? i : null;
  };
  const onPointer = (e: PointerEvent<SVGSVGElement>) => {
    const i = indexAt(e);
    setActive(i);
    if (dragging.current && i !== null && selection) setSelection([selection[0], i]);
  };
  const onPointerDown = (e: PointerEvent<SVGSVGElement>) => {
    if (!onZoom) return;
    const i = indexAt(e);
    if (i === null) return;
    dragging.current = true;
    setSelection([i, i]);
  };
  const onPointerUp = () => {
    if (!onZoom || !dragging.current) return;
    dragging.current = false;
    if (selection && selection[0] !== selection[1]) onZoom(Math.min(...selection), Math.max(...selection));
    setSelection(null);
  };

  const tableHeaders = useMemo<DataTableHeader<Record<string, string> & { id: string }>[]>(
    () => [{ key: 'category', header: 'Category' }, ...series.map((s, i) => ({ key: `s${i}`, header: s.name, align: 'end' as const }))],
    [series],
  );
  const tableRows = useMemo(
    () => categories.map((c, ci) => ({ id: String(ci), category: c, ...Object.fromEntries(series.map((s, si) => [`s${si}`, s.values[ci] === null ? 'No data' : formatValue(s.values[ci] as number)])) })),
    [categories, series, formatValue],
  );

  const groupW = type === 'histogram' ? band : stacked ? Math.min(band * 0.7, 48) : Math.min(band * 0.7, 48 * visible.length);
  const barW = stacked || type === 'histogram' ? groupW : groupW / Math.max(visible.length, 1);
  // Base of each series at each category, for stacked types.
  const bases = visible.map((_, si) => categories.map((__, i) => (stacked ? visible.slice(0, si).reduce((sum, s) => sum + (s.values[i] ?? 0), 0) : 0)));
  const chartName = { line: 'line chart', step: 'step chart', area: 'area chart', 'stacked-area': 'stacked area chart', bar: 'bar chart', 'stacked-bar': 'stacked bar chart', histogram: 'histogram' }[type];

  return (
    <figure className={cx('dt--chart', `dt--chart--${type}`, className)} aria-labelledby={`${id}-title`} aria-busy={loading || undefined}>
      <div className="dt--chart__header">
        <div>
          {titleHidden ? (
            <span id={`${id}-title`} className="dt--visually-hidden">
              {title}
            </span>
          ) : (
            <Heading id={`${id}-title`} className="dt--chart__title">
              {title}
            </Heading>
          )}
          {subtitle && <p className="dt--chart__subtitle">{subtitle}</p>}
        </div>
        <Button kind="ghost" size="sm" aria-pressed={asTable} onClick={() => setAsTable(!asTable)} disabled={loading}>
          {asTable ? 'View as chart' : 'View as table'}
        </Button>
      </div>
      <p id={`${id}-summary`} className="dt--visually-hidden">
        {summary}
      </p>

      {loading ? (
        <SkeletonText lines={4} />
      ) : asTable ? (
        <DataTable title={`${title}, data`} headers={tableHeaders} rows={tableRows} size="sm" />
      ) : (
        <div className="dt--chart__body" ref={wrap}>
          {valueTitle && <span className="dt--chart__axis-title">{valueTitle}</span>}
          <svg
            className="dt--chart__plot"
            width={width}
            height={height}
            role="img"
            aria-roledescription={chartName}
            aria-label={title}
            aria-describedby={`${id}-summary`}
            tabIndex={0}
            onKeyDown={onKey}
            onPointerMove={onPointer}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerLeave={() => {
              setActive(null);
              if (dragging.current) onPointerUp();
            }}
            onBlur={() => {
              setActive(null);
              setSelection(null);
            }}
          >
            {ticks.map((t) => (
              <g key={t}>
                <line className={t === 0 ? 'dt--chart__axis' : 'dt--chart__grid'} x1={MARGIN.left} x2={width - MARGIN.right} y1={y(t)} y2={y(t)} />
                <text className="dt--chart__tick" x={MARGIN.left - 8} y={y(t)} textAnchor="end" dominantBaseline="middle">
                  {formatValue(t)}
                </text>
              </g>
            ))}
            {categories.map((c, i) =>
              i % labelEvery === 0 ? (
                <text key={c + i} className="dt--chart__tick" x={xCenter(i)} y={height - 8} textAnchor="middle">
                  {c}
                </text>
              ) : null,
            )}
            {active !== null && <rect className="dt--chart__hover" x={MARGIN.left + band * active} y={MARGIN.top} width={band} height={plotH} />}
            {selection && (
              <rect
                className="dt--chart__selection"
                x={MARGIN.left + band * Math.min(...selection)}
                y={MARGIN.top}
                width={band * (Math.abs(selection[1] - selection[0]) + 1)}
                height={plotH}
              />
            )}
            {visible.map((s, si) => {
              const fade = dimmed && dimmed !== s.name ? 'dt--chart__series--dimmed' : undefined;
              const base = bases[si];
              if (isBar) {
                return (
                  <g key={s.name} className={fade} style={{ fill: color(s.name) }}>
                    {s.values.map((v, i) => {
                      if (v === null) return null;
                      const x = stacked || type === 'histogram' ? xCenter(i) - groupW / 2 : xCenter(i) - groupW / 2 + barW * si;
                      return <rect key={i} x={x + (type === 'histogram' ? 0.5 : 0)} y={y(base[i] + v)} width={Math.max(barW - 1, 1)} height={y(base[i]) - y(base[i] + v)} />;
                    })}
                  </g>
                );
              }
              // Line, step and area types: one path per run of values without gaps.
              const runs: number[][] = [];
              let run: number[] = [];
              s.values.forEach((v, i) => {
                if (v === null) {
                  if (run.length) runs.push(run);
                  run = [];
                } else run.push(i);
              });
              if (run.length) runs.push(run);
              const top = (i: number) => y(base[i] + (s.values[i] as number));
              const linePath = (idx: number[]) =>
                idx
                  .map((i, k) => {
                    if (k === 0) return `M${xCenter(i)},${top(i)}`;
                    return type === 'step' ? `H${xCenter(i)}V${top(i)}` : `L${xCenter(i)},${top(i)}`;
                  })
                  .join('');
              const areaPath = (idx: number[]) =>
                `${linePath(idx)}${[...idx].reverse().map((i) => `L${xCenter(i)},${y(base[i])}`).join('')}Z`;
              const dash = type === 'line' || type === 'step' ? DASH[colorIndex(s.name) % DASH.length] : '';
              return (
                <g key={s.name} className={fade} style={{ stroke: color(s.name), fill: color(s.name) }}>
                  {(type === 'area' || type === 'stacked-area') && runs.map((idx) => <path key={`a${idx[0]}`} d={areaPath(idx)} className="dt--chart__area" />)}
                  {runs.map((idx) => (
                    <path key={idx[0]} d={linePath(idx)} className="dt--chart__line" strokeDasharray={dash || undefined} />
                  ))}
                  {s.values.map((v, i) => (v === null ? null : <circle key={i} cx={xCenter(i)} cy={top(i)} r={active === i ? 4 : type === 'line' || type === 'step' ? 2.5 : 0} />))}
                </g>
              );
            })}
            {thresholds.map((t) => (
              <g key={t.label} className={cx('dt--chart__threshold', `dt--chart__threshold--${t.kind ?? 'error'}`)}>
                <line x1={MARGIN.left} x2={width - MARGIN.right} y1={y(t.value)} y2={y(t.value)} />
                <text x={width - MARGIN.right} y={y(t.value) - 4} textAnchor="end">
                  {t.label}
                </text>
              </g>
            ))}
            {annotations.map((a) =>
              a.index < categories.length ? (
                <g key={`${a.index}-${a.label}`} className="dt--chart__annotation">
                  <line x1={xCenter(a.index)} x2={xCenter(a.index)} y1={MARGIN.top} y2={MARGIN.top + plotH} />
                  <text x={xCenter(a.index) + 4} y={MARGIN.top + 10}>
                    {a.label}
                  </text>
                </g>
              ) : null,
            )}
          </svg>
          {active !== null && active < categories.length && (
            <div className="dt--chart__tooltip" style={{ insetInlineStart: Math.min(xCenter(active) + 12, width - 200) }} aria-hidden>
              <strong>{categories[active]}</strong>
              {visible.map((s) => (
                <span key={s.name}>
                  {s.name}: {s.values[active] === null ? 'No data' : formatValue(s.values[active] as number)}
                </span>
              ))}
              {stacked && visible.length > 1 && <span>Total: {formatValue(totals[active])}</span>}
              {eventsAt(active).map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          )}
          <div className="dt--visually-hidden" aria-live="polite">
            {tooltip}
          </div>
        </div>
      )}

      {series.length > 1 && !loading && !asTable && (
        <div className="dt--chart__legend" role="group" aria-label="Series">
          {series.map((s) => (
            <button
              key={s.name}
              type="button"
              className="dt--chart__legend-item"
              aria-pressed={only === s.name}
              onClick={() => setOnly(only === s.name ? null : s.name)}
              onPointerEnter={() => setDimmed(s.name)}
              onPointerLeave={() => setDimmed(null)}
              onFocus={() => setDimmed(s.name)}
              onBlur={() => setDimmed(null)}
            >
              <svg width="24" height="12" aria-hidden className="dt--chart__swatch" style={{ stroke: color(s.name), fill: color(s.name) }}>
                {type === 'line' || type === 'step' ? <line x1="0" x2="24" y1="6" y2="6" strokeDasharray={DASH[colorIndex(s.name) % DASH.length] || undefined} /> : <rect x="6" y="0" width="12" height="12" />}
              </svg>
              {s.name}
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
