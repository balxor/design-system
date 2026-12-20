import { useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChartFrame } from './ChartFrame';
import { DataTable, type DataTableHeader } from './DataTable';
import { cx, useDtId } from './util';

// CMP-036 Chart: scatter plot and box plot (FND-008). They take points or distributions instead of one value per category.

export interface PlotProps {
  /** States the insight or the question, such as "Slow requests come with high memory use". */
  title: string;
  subtitle?: string;
  /** One sentence on what the chart shows, read by assistive technology (FND-008). */
  summary: string;
  headingLevel?: 2 | 3 | 4;
  /** Height of the plot in pixels. */
  height?: number;
  loading?: boolean;
  className?: string;
  titleHidden?: boolean;
}

const MARGIN = { top: 8, right: 16, bottom: 28, left: 48 };
const defaultFormat = (n: number) => n.toLocaleString();
const color = (i: number) => `var(--dt-data-viz-categorical-${String(i + 1).padStart(2, '0')})`;

/** Even steps that cover the values. The scale starts at zero unless the values lie far from it. */
function scale(values: number[], count: number) {
  const high = Math.max(...values, 0);
  const lowest = Math.min(...values, high);
  const low = lowest >= 0 && lowest < high * 0.5 ? 0 : lowest;
  const raw = (high - low || 1) / count;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 2.5, 5, 10].find((m) => m * power >= raw) ?? 10) * power;
  const from = Math.floor(low / step) * step;
  const to = Math.max(from + step, Math.ceil(high / step) * step);
  // Rounding removes errors such as 0.30000000000000004.
  return { from, to, ticks: Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => Number((from + i * step).toPrecision(12))) };
}

/** Puts the tooltip on the side of the mark that has more room, so it does not cover the mark. */
export const beside = (x: number, width: number, gap: number) => (x > width / 2 ? { insetInlineEnd: width - x + gap } : { insetInlineStart: x + gap });

export function usePlotWidth(redraw: unknown) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(240, Math.floor(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [redraw]);
  return { ref, width };
}

/** Moves the highlighted mark with the arrow keys, Home, End and Esc. */
export function moveWith(e: KeyboardEvent, active: number | null, count: number, set: (i: number | null) => void) {
  if (e.key === 'Escape') return set(null);
  const next = { ArrowRight: (active ?? -1) + 1, ArrowLeft: (active ?? count) - 1, Home: 0, End: count - 1 }[e.key];
  if (next === undefined || !count) return;
  e.preventDefault();
  set(Math.min(count - 1, Math.max(0, next)));
}

export interface ScatterPoint {
  x: number;
  y: number;
  /** Names the point, such as a host. */
  label?: string;
}

export interface ScatterPlotProps extends PlotProps {
  series: { name: string; points: ScatterPoint[] }[];
  /** Name and unit of each measure, such as "Memory use (%)". */
  xTitle: string;
  yTitle: string;
  formatX?: (value: number) => string;
  formatY?: (value: number) => string;
}

/** Each series has its own shape, so series differ without color. */
function Marker({ shape, x, y, large }: { shape: number; x: number; y: number; large: boolean }) {
  const r = large ? 6 : 4;
  if (shape === 0) return <circle cx={x} cy={y} r={r} />;
  if (shape === 1) return <rect x={x - r} y={y - r} width={2 * r} height={2 * r} />;
  if (shape === 2) return <path d={`M${x},${y - r - 1}L${x + r + 1},${y + r}L${x - r - 1},${y + r}Z`} />;
  return <path d={`M${x},${y - r - 1}L${x + r + 1},${y}L${x},${y + r + 1}L${x - r - 1},${y}Z`} />;
}

export function ScatterPlot({ title, subtitle, summary, headingLevel = 3, height = 240, loading = false, className, titleHidden, series, xTitle, yTitle, formatX = defaultFormat, formatY = defaultFormat }: ScatterPlotProps) {
  const id = useDtId('scatter');
  const [asTable, setAsTable] = useState(false);
  const { ref, width } = usePlotWidth(asTable || loading);
  const [active, setActive] = useState<number | null>(null);
  const [only, setOnly] = useState<string | null>(null);
  const [dimmed, setDimmed] = useState<string | null>(null);
  // All points from left to right, the order in which the arrow keys visit them.
  const points = useMemo(
    () => series.flatMap((s, si) => (only && s.name !== only ? [] : s.points.map((p) => ({ ...p, series: s.name, si })))).sort((a, b) => a.x - b.x || a.y - b.y),
    [series, only],
  );
  const all = series.flatMap((s) => s.points);
  const xs = scale(all.map((p) => p.x), Math.max(2, Math.min(6, Math.floor(width / 100))));
  const ys = scale(all.map((p) => p.y), 4);
  const plotW = width - MARGIN.left - MARGIN.right;
  const plotH = height - MARGIN.top - MARGIN.bottom;
  const px = (v: number) => MARGIN.left + ((v - xs.from) / (xs.to - xs.from)) * plotW;
  const py = (v: number) => MARGIN.top + plotH - ((v - ys.from) / (ys.to - ys.from)) * plotH;
  const point = active === null ? undefined : points[active];
  const onPointer = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    let best = -1;
    let distance = 24;
    points.forEach((p, i) => {
      const d = Math.hypot(px(p.x) - (e.clientX - box.left), py(p.y) - (e.clientY - box.top));
      if (d < distance) [best, distance] = [i, d];
    });
    setActive(best < 0 ? null : best);
  };
  type TableRow = { id: string; label: string; series: string; x: number; y: number };
  const headers: DataTableHeader<TableRow>[] = [
    { key: 'label', header: 'Point' },
    ...(series.length > 1 ? [{ key: 'series' as const, header: 'Series', sortable: true }] : []),
    { key: 'x', header: xTitle, align: 'end', sortable: true, sortValue: (p) => p.x, render: (p) => formatX(p.x) },
    { key: 'y', header: yTitle, align: 'end', sortable: true, sortValue: (p) => p.y, render: (p) => formatY(p.y) },
  ];
  const tableRows = series.flatMap((s, si) => s.points.map((p, i) => ({ id: `${si}-${i}`, label: p.label ?? `Point ${i + 1}`, series: s.name, x: p.x, y: p.y })));
  return (
    <ChartFrame
      id={id}
      className={cx('dt--chart--scatter', className)}
      title={title}
      titleHidden={titleHidden}
      subtitle={subtitle}
      summary={summary}
      headingLevel={headingLevel}
      loading={loading}
      asTable={asTable}
      onTableChange={setAsTable}
      table={<DataTable title={`${title}, data`} headers={headers} rows={tableRows} size="sm" />}
      legend={
        series.length > 1 && (
          <div className="dt--chart__legend" role="group" aria-label="Series">
            {series.map((s, si) => (
              <button
                key={s.name}
                type="button"
                className="dt--chart__legend-item"
                aria-pressed={only === s.name}
                onClick={() => {
                  setActive(null);
                  setOnly(only === s.name ? null : s.name);
                }}
                onPointerEnter={() => setDimmed(s.name)}
                onPointerLeave={() => setDimmed(null)}
                onFocus={() => setDimmed(s.name)}
                onBlur={() => setDimmed(null)}
              >
                <svg width="12" height="12" aria-hidden style={{ fill: color(si) }}>
                  <Marker shape={si % 4} x={6} y={6} large={false} />
                </svg>
                {s.name}
              </button>
            ))}
          </div>
        )
      }
    >
      <div className="dt--chart__body" ref={ref}>
        <span className="dt--chart__axis-title">{yTitle}</span>
        <svg
          className="dt--chart__plot"
          width={width}
          height={height}
          role="img"
          aria-roledescription="scatter plot"
          aria-label={title}
          aria-describedby={`${id}-summary`}
          tabIndex={0}
          onKeyDown={(e) => moveWith(e, active, points.length, setActive)}
          onPointerMove={onPointer}
          onPointerLeave={() => setActive(null)}
          onBlur={() => setActive(null)}
        >
          {ys.ticks.map((t, i) => (
            <g key={t}>
              <line className={i === 0 ? 'dt--chart__axis' : 'dt--chart__grid'} x1={MARGIN.left} x2={width - MARGIN.right} y1={py(t)} y2={py(t)} />
              <text className="dt--chart__tick" x={MARGIN.left - 8} y={py(t)} textAnchor="end" dominantBaseline="middle">
                {formatY(t)}
              </text>
            </g>
          ))}
          {xs.ticks.map((t) => (
            <g key={t}>
              <line className="dt--chart__grid" x1={px(t)} x2={px(t)} y1={MARGIN.top} y2={MARGIN.top + plotH} />
              <text className="dt--chart__tick" x={px(t)} y={height - 8} textAnchor="middle">
                {formatX(t)}
              </text>
            </g>
          ))}
          {points.map((p, i) => (
            <g key={i} className={cx('dt--chart__point', dimmed && dimmed !== p.series && 'dt--chart__series--dimmed')} style={{ fill: color(p.si) }}>
              <Marker shape={p.si % 4} x={px(p.x)} y={py(p.y)} large={false} />
            </g>
          ))}
          {point && (
            <g className="dt--chart__point dt--chart__point--active" style={{ fill: color(point.si) }}>
              <Marker shape={point.si % 4} x={px(point.x)} y={py(point.y)} large />
            </g>
          )}
        </svg>
        <span className="dt--chart__axis-title dt--chart__axis-title--x">{xTitle}</span>
        {point && (
          <div className="dt--chart__tooltip" style={beside(px(point.x), width, 12)} aria-hidden>
            <strong>{point.label ?? point.series}</strong>
            {point.label && series.length > 1 && <span>{point.series}</span>}
            <span>
              {xTitle}: {formatX(point.x)}
            </span>
            <span>
              {yTitle}: {formatY(point.y)}
            </span>
          </div>
        )}
        <div className="dt--visually-hidden" aria-live="polite">
          {point && `${[point.label, series.length > 1 && point.series].filter(Boolean).join(', ')}${point.label || series.length > 1 ? ': ' : ''}${xTitle} ${formatX(point.x)}, ${yTitle} ${formatY(point.y)}`}
        </div>
      </div>
    </ChartFrame>
  );
}

export interface Distribution {
  /** Label on the horizontal axis. */
  category: string;
  /** Ends of the whiskers: the lowest and highest values that are not outliers. */
  low: number;
  q1: number;
  median: number;
  q3: number;
  high: number;
  outliers?: number[];
}

export interface BoxPlotProps extends PlotProps {
  distributions: Distribution[];
  /** Name and unit of the measure, such as "Response time (ms)". */
  valueTitle?: string;
  formatValue?: (value: number) => string;
}

export function BoxPlot({ title, subtitle, summary, headingLevel = 3, height = 240, loading = false, className, titleHidden, distributions, valueTitle, formatValue = defaultFormat }: BoxPlotProps) {
  const id = useDtId('box');
  const [asTable, setAsTable] = useState(false);
  const { ref, width } = usePlotWidth(asTable || loading);
  const [active, setActive] = useState<number | null>(null);
  const ys = scale(distributions.flatMap((d) => [d.low, d.high, ...(d.outliers ?? [])]), 4);
  const plotW = width - MARGIN.left - MARGIN.right;
  const plotH = height - MARGIN.top - MARGIN.bottom;
  const band = plotW / Math.max(distributions.length, 1);
  const x = (i: number) => MARGIN.left + band * i + band / 2;
  const y = (v: number) => MARGIN.top + plotH - ((v - ys.from) / (ys.to - ys.from)) * plotH;
  const box = Math.min(band * 0.5, 48);
  const labelEvery = Math.max(1, Math.ceil((distributions.length * 56) / plotW));
  const facts = (d: Distribution): [string, string][] => [
    ['Highest', formatValue(d.high)],
    ['Upper quartile', formatValue(d.q3)],
    ['Median', formatValue(d.median)],
    ['Lower quartile', formatValue(d.q1)],
    ['Lowest', formatValue(d.low)],
    ...(d.outliers?.length ? ([['Outliers', d.outliers.map(formatValue).join(', ')]] as [string, string][]) : []),
  ];
  const shown = active === null ? undefined : distributions[active];
  const columns = ['Lowest', 'Lower quartile', 'Median', 'Upper quartile', 'Highest', 'Outliers'];
  const headers: DataTableHeader<Record<string, string> & { id: string }>[] = [{ key: 'category', header: 'Category' }, ...columns.map((c) => ({ key: c, header: c, align: 'end' as const }))];
  const tableRows = distributions.map((d, i) => ({ id: String(i), category: d.category, Outliers: 'None', ...Object.fromEntries(facts(d)) }));
  return (
    <ChartFrame
      id={id}
      className={cx('dt--chart--box', className)}
      title={title}
      titleHidden={titleHidden}
      subtitle={subtitle}
      summary={summary}
      headingLevel={headingLevel}
      loading={loading}
      asTable={asTable}
      onTableChange={setAsTable}
      table={<DataTable title={`${title}, data`} headers={headers} rows={tableRows} size="sm" />}
    >
      <div className="dt--chart__body" ref={ref}>
        {valueTitle && <span className="dt--chart__axis-title">{valueTitle}</span>}
        <svg
          className="dt--chart__plot"
          width={width}
          height={height}
          role="img"
          aria-roledescription="box plot"
          aria-label={title}
          aria-describedby={`${id}-summary`}
          tabIndex={0}
          onKeyDown={(e) => moveWith(e, active, distributions.length, setActive)}
          onPointerMove={(e) => {
            const i = Math.floor((e.clientX - e.currentTarget.getBoundingClientRect().left - MARGIN.left) / band);
            setActive(i >= 0 && i < distributions.length ? i : null);
          }}
          onPointerLeave={() => setActive(null)}
          onBlur={() => setActive(null)}
        >
          {ys.ticks.map((t, i) => (
            <g key={t}>
              <line className={i === 0 ? 'dt--chart__axis' : 'dt--chart__grid'} x1={MARGIN.left} x2={width - MARGIN.right} y1={y(t)} y2={y(t)} />
              <text className="dt--chart__tick" x={MARGIN.left - 8} y={y(t)} textAnchor="end" dominantBaseline="middle">
                {formatValue(t)}
              </text>
            </g>
          ))}
          {active !== null && <rect className="dt--chart__hover" x={MARGIN.left + band * active} y={MARGIN.top} width={band} height={plotH} />}
          {distributions.map((d, i) => (
            <g key={d.category} className="dt--chart__box" style={{ stroke: color(0), fill: color(0) }}>
              {i % labelEvery === 0 && (
                <text className="dt--chart__tick" x={x(i)} y={height - 8} textAnchor="middle">
                  {d.category}
                </text>
              )}
              <path className="dt--chart__line" d={`M${x(i)},${y(d.high)}V${y(d.q3)}M${x(i)},${y(d.q1)}V${y(d.low)}M${x(i) - box / 4},${y(d.high)}h${box / 2}M${x(i) - box / 4},${y(d.low)}h${box / 2}`} />
              <rect className="dt--chart__box-body" x={x(i) - box / 2} y={y(d.q3)} width={box} height={Math.max(1, y(d.q1) - y(d.q3))} />
              <path className="dt--chart__box-median" d={`M${x(i) - box / 2},${y(d.median)}h${box}`} />
              {d.outliers?.map((o, k) => (
                <circle key={k} className="dt--chart__outlier" cx={x(i)} cy={y(o)} r={3} />
              ))}
            </g>
          ))}
        </svg>
        {shown && (
          <div className="dt--chart__tooltip" style={beside(x(active!), width, box / 2 + 12)} aria-hidden>
            <strong>{shown.category}</strong>
            {facts(shown).map(([k, v]) => (
              <span key={k}>
                {k}: {v}
              </span>
            ))}
          </div>
        )}
        <div className="dt--visually-hidden" aria-live="polite">
          {shown &&
            `${shown.category}: ${facts(shown)
              .map(([k, v]) => `${k.toLowerCase()} ${v}`)
              .join(', ')}`}
        </div>
      </div>
    </ChartFrame>
  );
}
