import { useMemo, useState, type KeyboardEvent } from 'react';
import { Button } from './Button';
import { DataTable, type DataTableHeader } from './DataTable';
import { cx, useDtId } from './util';

// Data visualization components for small spaces and special questions (FND-008): sparkline, meter, donut chart and heatmap.

const categorical = (i: number) => `var(--dt-data-viz-categorical-${String((i % 14) + 1).padStart(2, '0')})`;
const defaultFormat = (n: number) => n.toLocaleString();

// CMP-039 Sparkline

export interface SparklineProps {
  values: Array<number | null>;
  /** Names the trend for assistive technology, such as "Requests per minute, last hour, rising from 120 to 180". */
  label: string;
  /** The latest value as text, shown after the line. */
  latest?: string;
  /** Area under the line. */
  area?: boolean;
  width?: number;
  height?: number;
}

export function Sparkline({ values, label, latest, area = false, width = 96, height = 24 }: SparklineProps) {
  const nums = values.filter((v): v is number => v !== null);
  const min = Math.min(...nums, 0);
  const max = Math.max(...nums, 1);
  const x = (i: number) => (values.length < 2 ? width / 2 : (i / (values.length - 1)) * (width - 2) + 1);
  const y = (v: number) => height - 1 - ((v - min) / (max - min || 1)) * (height - 2);
  // Each run of values between missing values is drawn on its own, so a gap stays a gap (FND-008).
  const runs: Array<{ start: number; end: number; d: string }> = [];
  values.forEach((v, i) => {
    if (v === null) return;
    const last = runs[runs.length - 1];
    if (last && last.end === i - 1) {
      last.end = i;
      last.d += `L${x(i)},${y(v)}`;
    } else runs.push({ start: i, end: i, d: `M${x(i)},${y(v)}` });
  });
  const lastIndex = values.map((v, i) => (v === null ? -1 : i)).filter((i) => i >= 0).pop();
  return (
    <span className="dt--sparkline">
      <svg width={width} height={height} role="img" aria-label={label} className="dt--sparkline__plot">
        {area && runs.map((r) => <path key={`a${r.start}`} d={`${r.d}L${x(r.end)},${height}L${x(r.start)},${height}Z`} className="dt--sparkline__area" />)}
        {runs.map((r) =>
          r.start === r.end ? (
            <circle key={r.start} cx={x(r.start)} cy={y(values[r.start] as number)} r={1.5} className="dt--sparkline__dot" />
          ) : (
            <path key={r.start} d={r.d} className="dt--sparkline__line" />
          ),
        )}
        {lastIndex !== undefined && <circle cx={x(lastIndex)} cy={y(values[lastIndex] as number)} r={2} className="dt--sparkline__dot" />}
      </svg>
      {latest && (
        <span className="dt--sparkline__latest" aria-hidden>
          {latest}
        </span>
      )}
    </span>
  );
}

// CMP-040 Meter

export interface MeterProps {
  label: string;
  value: number;
  max?: number;
  /** The value as text, such as "72%" or "720 of 1,000 GB". */
  valueText?: string;
  /** Values at which the meter turns to warning and to error. */
  warningAt?: number;
  errorAt?: number;
  /** A target or limit marked on the track. */
  target?: { value: number; label: string };
  helperText?: string;
}

export function Meter({ label, value, max = 100, valueText, warningAt, errorAt, target, helperText }: MeterProps) {
  const id = useDtId('meter');
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const status = errorAt !== undefined && value >= errorAt ? 'error' : warningAt !== undefined && value >= warningAt ? 'warning' : 'normal';
  const statusText = status === 'normal' ? '' : status === 'error' ? ', above the error limit' : ', above the warning limit';
  const text = valueText ?? `${Math.round(pct)}%`;
  return (
    <div className={cx('dt--meter', `dt--meter--${status}`)}>
      <div className="dt--meter__header">
        <span id={`${id}-label`} className="dt--meter__label">
          {label}
        </span>
        <span className="dt--meter__value">
          {text}
          {status !== 'normal' && <span className="dt--meter__status">{status === 'error' ? 'Error' : 'Warning'}</span>}
        </span>
      </div>
      <div
        className="dt--meter__track"
        role="meter"
        aria-labelledby={`${id}-label`}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={`${text}${statusText}`}
        aria-describedby={helperText ? `${id}-helper` : undefined}
      >
        <div className="dt--meter__bar" style={{ inlineSize: `${pct}%` }} />
        {target && <div className="dt--meter__target" style={{ insetInlineStart: `${Math.min(100, (target.value / max) * 100)}%` }} title={target.label} />}
      </div>
      {(helperText || target) && (
        <p id={`${id}-helper`} className="dt--meter__helper">
          {[helperText, target && `${target.label}`].filter(Boolean).join('. ')}
        </p>
      )}
    </div>
  );
}

// CMP-041 Donut chart

export interface DonutChartProps {
  title: string;
  summary: string;
  /** Five parts or fewer (FND-008). */
  data: Array<{ name: string; value: number }>;
  /** Label of the total in the center, such as "Alerts". */
  totalLabel: string;
  formatValue?: (n: number) => string;
  headingLevel?: 2 | 3 | 4;
  size?: number;
  /** Hides the title visually when a widget (CMP-044) already shows it. The title still names the chart for assistive technology. */
  titleHidden?: boolean;
}

export function DonutChart({ title, summary, data, totalLabel, formatValue = defaultFormat, headingLevel = 3, size = 160, titleHidden = false }: DonutChartProps) {
  const id = useDtId('donut');
  const [asTable, setAsTable] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const Heading = `h${headingLevel}` as const;
  const total = data.reduce((s, d) => s + d.value, 0);
  const r = size / 2 - 12;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const arcs = data.map((d, i) => {
    const len = total ? (d.value / total) * c : 0;
    const arc = { ...d, i, len, offset };
    offset += len;
    return arc;
  });
  const pct = (v: number) => (total ? Math.round((v / total) * 100) : 0);
  const onKey = (e: KeyboardEvent) => {
    const last = data.length - 1;
    const next = { ArrowRight: (active ?? -1) + 1, ArrowDown: (active ?? -1) + 1, ArrowLeft: (active ?? last + 1) - 1, ArrowUp: (active ?? last + 1) - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return e.key === 'Escape' && setActive(null);
    e.preventDefault();
    setActive((next + data.length) % data.length);
  };
  const headers: DataTableHeader<{ id: string; name: string; value: string; share: string }>[] = [
    { key: 'name', header: 'Part' },
    { key: 'value', header: 'Value', align: 'end' },
    { key: 'share', header: 'Share', align: 'end' },
  ];
  return (
    <figure className="dt--chart dt--donut" aria-labelledby={`${id}-title`}>
      <div className="dt--chart__header">
        {titleHidden ? (
          <span id={`${id}-title`} className="dt--visually-hidden">
            {title}
          </span>
        ) : (
          <Heading id={`${id}-title`} className="dt--chart__title">
            {title}
          </Heading>
        )}
        <Button kind="ghost" size="sm" aria-pressed={asTable} onClick={() => setAsTable(!asTable)}>
          {asTable ? 'View as chart' : 'View as table'}
        </Button>
      </div>
      <p id={`${id}-summary`} className="dt--visually-hidden">
        {summary}
      </p>
      {asTable ? (
        <DataTable title={`${title}, data`} size="sm" headers={headers} rows={data.map((d) => ({ id: d.name, name: d.name, value: formatValue(d.value), share: `${pct(d.value)}%` }))} />
      ) : (
        <div className="dt--donut__body">
          <svg
            width={size}
            height={size}
            role="img"
            aria-roledescription="donut chart"
            aria-label={title}
            aria-describedby={`${id}-summary`}
            tabIndex={0}
            onKeyDown={onKey}
            onBlur={() => setActive(null)}
            className="dt--donut__plot"
          >
            <circle cx={size / 2} cy={size / 2} r={r} className="dt--donut__track" />
            {arcs.map((a) => (
              <circle
                key={a.name}
                cx={size / 2}
                cy={size / 2}
                r={r}
                className={cx('dt--donut__arc', active !== null && active !== a.i && 'dt--chart__series--dimmed')}
                style={{ stroke: categorical(a.i) }}
                strokeDasharray={`${Math.max(a.len - 1, 0)} ${c}`}
                strokeDashoffset={-a.offset}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
                onPointerEnter={() => setActive(a.i)}
                onPointerLeave={() => setActive(null)}
              />
            ))}
            <text x={size / 2} y={size / 2 - 4} textAnchor="middle" className="dt--donut__total">
              {formatValue(active === null ? total : data[active].value)}
            </text>
            <text x={size / 2} y={size / 2 + 16} textAnchor="middle" className="dt--donut__total-label">
              {active === null ? totalLabel : data[active].name}
            </text>
          </svg>
          <ul className="dt--donut__legend">
            {data.map((d, i) => (
              <li key={d.name} className={cx(active !== null && active !== i && 'dt--chart__series--dimmed')}>
                <span className="dt--donut__swatch" style={{ background: categorical(i) }} aria-hidden />
                <span className="dt--donut__name">{d.name}</span>
                <span className="dt--donut__value">
                  {formatValue(d.value)} ({pct(d.value)}%)
                </span>
              </li>
            ))}
          </ul>
          <div className="dt--visually-hidden" aria-live="polite">
            {active === null ? '' : `${data[active].name}: ${formatValue(data[active].value)}, ${pct(data[active].value)}% of ${formatValue(total)}`}
          </div>
        </div>
      )}
    </figure>
  );
}

// CMP-042 Heatmap

export interface HeatmapProps {
  title: string;
  summary: string;
  /** Row labels, such as days. */
  rows: string[];
  /** Column labels, such as hours. */
  columns: string[];
  /** values[row][column]; null is no data. */
  values: Array<Array<number | null>>;
  /** Names the measure, such as "Failed logins". */
  valueLabel: string;
  formatValue?: (n: number) => string;
  headingLevel?: 2 | 3 | 4;
  /** Hides the title visually when a widget (CMP-044) already shows it. The title still names the chart for assistive technology. */
  titleHidden?: boolean;
}

export function Heatmap({ title, summary, rows, columns, values, valueLabel, formatValue = defaultFormat, headingLevel = 3, titleHidden = false }: HeatmapProps) {
  const id = useDtId('heatmap');
  const [asTable, setAsTable] = useState(false);
  const [active, setActive] = useState<[number, number] | null>(null);
  const Heading = `h${headingLevel}` as const;
  const nums = values.flat().filter((v): v is number => v !== null);
  const max = Math.max(1, ...nums);
  const min = Math.min(0, ...nums);
  const step = (v: number) => Math.min(10, Math.max(1, Math.ceil(((v - min) / (max - min || 1)) * 10)));
  const onKey = (e: KeyboardEvent) => {
    const [r, c] = active ?? [0, -1];
    const moves: Record<string, [number, number]> = {
      ArrowRight: [r, Math.min(columns.length - 1, c + 1)],
      ArrowLeft: [r, Math.max(0, c - 1)],
      ArrowDown: [Math.min(rows.length - 1, r + 1), Math.max(0, c)],
      ArrowUp: [Math.max(0, r - 1), Math.max(0, c)],
      Home: [r, 0],
      End: [r, columns.length - 1],
    };
    if (e.key === 'Escape') return setActive(null);
    if (!moves[e.key]) return;
    e.preventDefault();
    setActive(moves[e.key]);
  };
  const legendSteps = Array.from({ length: 10 }, (_, i) => i + 1);
  const tableHeaders = useMemo<DataTableHeader<Record<string, string> & { id: string }>[]>(
    () => [{ key: 'row', header: '' }, ...columns.map((c, i) => ({ key: `c${i}`, header: c, align: 'end' as const }))],
    [columns],
  );
  const announce = active ? `${rows[active[0]]}, ${columns[active[1]]}: ${values[active[0]][active[1]] === null ? 'no data' : `${formatValue(values[active[0]][active[1]] as number)} ${valueLabel.toLowerCase()}`}` : '';
  return (
    <figure className="dt--chart dt--heatmap" aria-labelledby={`${id}-title`}>
      <div className="dt--chart__header">
        {titleHidden ? (
          <span id={`${id}-title`} className="dt--visually-hidden">
            {title}
          </span>
        ) : (
          <Heading id={`${id}-title`} className="dt--chart__title">
            {title}
          </Heading>
        )}
        <Button kind="ghost" size="sm" aria-pressed={asTable} onClick={() => setAsTable(!asTable)}>
          {asTable ? 'View as chart' : 'View as table'}
        </Button>
      </div>
      <p id={`${id}-summary`} className="dt--visually-hidden">
        {summary}
      </p>
      {asTable ? (
        <DataTable
          title={`${title}, data`}
          size="sm"
          headers={tableHeaders.map((h, i) => (i === 0 ? { ...h, header: valueLabel } : h))}
          rows={rows.map((r, ri) => ({ id: r, row: r, ...Object.fromEntries(columns.map((_, ci) => [`c${ci}`, values[ri][ci] === null ? 'No data' : formatValue(values[ri][ci] as number)])) }))}
        />
      ) : (
        <div className="dt--heatmap__body">
          <div
            className="dt--heatmap__grid"
            role="img"
            aria-roledescription="heatmap"
            aria-label={title}
            aria-describedby={`${id}-summary`}
            tabIndex={0}
            onKeyDown={onKey}
            onBlur={() => setActive(null)}
            style={{ gridTemplateColumns: `max-content repeat(${columns.length}, minmax(var(--dt-spacing-06), 1fr))` }}
          >
            <span />
            {columns.map((c, ci) => (
              <span key={c} className="dt--heatmap__col" aria-hidden>
                {ci % Math.ceil(columns.length / 12) === 0 ? c : ''}
              </span>
            ))}
            {rows.map((r, ri) => [
              <span key={r} className="dt--heatmap__row" aria-hidden>
                {r}
              </span>,
              ...columns.map((c, ci) => {
                const v = values[ri][ci];
                const isActive = active?.[0] === ri && active?.[1] === ci;
                return (
                  <span
                    key={`${r}-${c}`}
                    className={cx('dt--heatmap__cell', v === null && 'dt--heatmap__cell--empty', isActive && 'dt--heatmap__cell--active')}
                    style={v === null ? undefined : { background: `var(--dt-data-viz-sequential-${String(step(v)).padStart(2, '0')})` }}
                    onPointerEnter={() => setActive([ri, ci])}
                    onPointerLeave={() => setActive(null)}
                  />
                );
              }),
            ])}
          </div>
          {active && (
            <div className="dt--chart__tooltip dt--heatmap__tooltip" aria-hidden>
              <strong>
                {rows[active[0]]}, {columns[active[1]]}
              </strong>
              <span>
                {valueLabel}: {values[active[0]][active[1]] === null ? 'No data' : formatValue(values[active[0]][active[1]] as number)}
              </span>
            </div>
          )}
          <div className="dt--heatmap__legend" aria-hidden>
            <span>{formatValue(min)}</span>
            {legendSteps.map((s) => (
              <span key={s} className="dt--heatmap__legend-step" style={{ background: `var(--dt-data-viz-sequential-${String(s).padStart(2, '0')})` }} />
            ))}
            <span>{formatValue(max)}</span>
          </div>
          <div className="dt--visually-hidden" aria-live="polite">
            {announce}
          </div>
        </div>
      )}
    </figure>
  );
}
