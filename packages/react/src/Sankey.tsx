import { useMemo, useState } from 'react';
import { ChartFrame } from './ChartFrame';
import { beside, moveWith, usePlotWidth, type PlotProps } from './ChartPlots';
import { DataTable, type DataTableHeader } from './DataTable';
import { cx, useDtId } from './util';

// CMP-063 Sankey chart (FND-008)

export interface SankeyNode {
  id: string;
  label: string;
}

export interface SankeyFlow {
  from: string;
  to: string;
  value: number;
}

export interface SankeyChartProps extends PlotProps {
  /** From top to bottom within a column. A place that both sends and receives appears twice, such as "LAN" as source and "LAN" as destination. */
  nodes: SankeyNode[];
  /** Flows go from left to right and never in a loop. */
  flows: SankeyFlow[];
  /** Name and unit of the value, such as "Traffic (GB)". */
  valueTitle: string;
  formatValue?: (value: number) => string;
}

interface PlacedNode extends SankeyNode {
  column: number;
  order: number;
  total: number;
  y: number;
  h: number;
}

const BAR = 12;
const SPACE = 24;
const TOP = 8;
/** Below this width the chart scrolls inside its frame. */
const MIN_WIDTH = 480;
const color = (i: number) => `var(--dt-data-viz-categorical-${String((i % 14) + 1).padStart(2, '0')})`;

/** Columns from left to right, and the height of every node and flow in proportion to its value. */
function layout(nodes: SankeyNode[], flows: SankeyFlow[], height: number) {
  const known = new Set(nodes.map((n) => n.id));
  const valid = flows.filter((f) => f.value > 0 && f.from !== f.to && known.has(f.from) && known.has(f.to));
  const column = new Map(nodes.map((n) => [n.id, 0]));
  // Every pass moves a node to the right of the nodes that flow into it. A loop would not end, so the number of passes is limited.
  for (let pass = 0; pass < nodes.length; pass += 1) {
    let moved = false;
    for (const f of valid) {
      const next = Math.min(nodes.length - 1, column.get(f.from)! + 1);
      if (column.get(f.to)! < next) {
        column.set(f.to, next);
        moved = true;
      }
    }
    if (!moved) break;
  }
  const sum = (list: SankeyFlow[]) => list.reduce((a, f) => a + f.value, 0);
  const placed: PlacedNode[] = nodes
    .map((n, order) => ({ ...n, order, column: column.get(n.id)!, total: Math.max(sum(valid.filter((f) => f.from === n.id)), sum(valid.filter((f) => f.to === n.id))), y: 0, h: 0 }))
    .filter((n) => n.total > 0);
  const columns = Math.max(0, ...placed.map((n) => n.column)) + 1;
  const inColumn = (c: number) => placed.filter((n) => n.column === c);
  const perUnit = Math.min(...Array.from({ length: columns }, (_, c) => (height - 2 * TOP - (inColumn(c).length - 1) * SPACE) / (inColumn(c).reduce((a, n) => a + n.total, 0) || 1)));
  for (let c = 0; c < columns; c += 1) {
    const list = inColumn(c);
    const used = list.reduce((a, n) => a + n.total * perUnit, 0) + (list.length - 1) * SPACE;
    let y = TOP + (height - 2 * TOP - used) / 2;
    for (const n of list) {
      n.h = Math.max(1, n.total * perUnit);
      n.y = y;
      y += n.h + SPACE;
    }
  }
  const at = new Map(placed.map((n) => [n.id, n]));
  // Flows leave and enter a node in the order of the nodes at their other end, so they cross as little as possible.
  const out = new Map<string, number>();
  const into = new Map<string, number>();
  const links = valid.map((f) => ({ ...f, w: Math.max(1, f.value * perUnit), y0: 0, y1: 0 }));
  for (const l of [...links].sort((a, b) => at.get(a.to)!.y - at.get(b.to)!.y)) {
    const start = out.get(l.from) ?? 0;
    l.y0 = at.get(l.from)!.y + start + l.w / 2;
    out.set(l.from, start + l.w);
  }
  for (const l of [...links].sort((a, b) => at.get(a.from)!.y - at.get(b.from)!.y)) {
    const start = into.get(l.to) ?? 0;
    l.y1 = at.get(l.to)!.y + start + l.w / 2;
    into.set(l.to, start + l.w);
  }
  return { nodes: placed.sort((a, b) => a.column - b.column || a.order - b.order), links, columns, at };
}

export function SankeyChart({ title, titleHidden, subtitle, summary, headingLevel = 3, height = 320, loading = false, className, nodes, flows, valueTitle, formatValue = (n) => n.toLocaleString() }: SankeyChartProps) {
  const id = useDtId('sankey');
  const [asTable, setAsTable] = useState(false);
  const { ref, width: room } = usePlotWidth(asTable || loading);
  const [active, setActive] = useState<number | null>(null);
  const width = Math.max(MIN_WIDTH, room);
  const plan = useMemo(() => layout(nodes, flows, height), [nodes, flows, height]);
  const x = (column: number) => (plan.columns < 2 ? 0 : (column / (plan.columns - 1)) * (width - BAR));
  const name = (nodeId: string) => nodes.find((n) => n.id === nodeId)?.label ?? nodeId;
  const node = active === null ? undefined : plan.nodes[active];
  const touches = (l: SankeyFlow) => l.from === node?.id || l.to === node?.id;
  const detail = node ? plan.links.filter(touches).sort((a, b) => b.value - a.value) : [];
  const line = (l: SankeyFlow) => (l.from === node?.id ? `To ${name(l.to)}: ${formatValue(l.value)}` : `From ${name(l.from)}: ${formatValue(l.value)}`);
  type Row = { id: string; from: string; to: string; value: number };
  const headers: DataTableHeader<Row>[] = [
    { key: 'from', header: 'From', sortable: true },
    { key: 'to', header: 'To', sortable: true },
    { key: 'value', header: valueTitle, align: 'end', sortable: true, sortValue: (r) => r.value, render: (r) => formatValue(r.value) },
  ];
  return (
    <ChartFrame
      id={id}
      className={cx('dt--sankey', className)}
      title={title}
      titleHidden={titleHidden}
      subtitle={subtitle}
      summary={summary}
      headingLevel={headingLevel}
      loading={loading}
      asTable={asTable}
      onTableChange={setAsTable}
      table={<DataTable title={`${title}, data`} headers={headers} rows={flows.map((f, i) => ({ id: String(i), from: name(f.from), to: name(f.to), value: f.value }))} size="sm" />}
    >
      <div className="dt--chart__body" ref={ref}>
        <span className="dt--chart__axis-title">{valueTitle}</span>
        <div className="dt--sankey__scroll">
          <svg
            className="dt--chart__plot dt--sankey__plot"
            width={width}
            height={height}
            role="img"
            aria-roledescription="Sankey chart"
            aria-label={title}
            aria-describedby={`${id}-summary`}
            tabIndex={0}
            onKeyDown={(e) => moveWith(e, active, plan.nodes.length, setActive)}
            onPointerLeave={() => setActive(null)}
            onBlur={() => setActive(null)}
          >
            {plan.links.map((l, i) => {
              const from = plan.at.get(l.from)!;
              const x0 = x(from.column) + BAR;
              const x1 = x(plan.at.get(l.to)!.column);
              const mid = (x0 + x1) / 2;
              return (
                <path
                  key={i}
                  className={cx('dt--sankey__flow', node && (touches(l) ? 'dt--sankey__flow--active' : 'dt--sankey__flow--dimmed'))}
                  d={`M${x0},${l.y0}C${mid},${l.y0} ${mid},${l.y1} ${x1},${l.y1}`}
                  style={{ stroke: color(from.order), strokeWidth: l.w }}
                />
              );
            })}
            {plan.nodes.map((n, i) => {
              const last = n.column === plan.columns - 1 && plan.columns > 1;
              return (
                <g key={n.id} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} className={cx('dt--sankey__node', node?.id === n.id && 'dt--sankey__node--active')}>
                  {/* An area of at least 24 pixels, so that a small node can be pointed at. */}
                  <rect className="dt--sankey__target" x={last ? x(n.column) - 120 : x(n.column)} y={n.y + n.h / 2 - Math.max(24, n.h) / 2} width={BAR + 120} height={Math.max(24, n.h)} />
                  <rect x={x(n.column)} y={n.y} width={BAR} height={n.h} style={{ fill: color(n.order) }} className="dt--sankey__bar" />
                  <text className="dt--sankey__label" x={last ? x(n.column) - 8 : x(n.column) + BAR + 8} y={n.y + n.h / 2} textAnchor={last ? 'end' : 'start'} dominantBaseline="central">
                    {n.label} <tspan className="dt--sankey__value">{formatValue(n.total)}</tspan>
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        {node && (
          <div className="dt--chart__tooltip" style={{ ...beside(Math.min(x(node.column), room), room, 32), insetBlockStart: Math.max(0, Math.min(node.y, height - 112)) }} aria-hidden>
            <strong>
              {node.label}: {formatValue(node.total)}
            </strong>
            {detail.slice(0, 4).map((l, i) => (
              <span key={i}>{line(l)}</span>
            ))}
            {detail.length > 4 && <span>{detail.length - 4} more in the table</span>}
          </div>
        )}
        <div className="dt--visually-hidden" aria-live="polite">
          {node && [`${node.label}, ${formatValue(node.total)}`, ...detail.map(line)].join('. ')}
        </div>
      </div>
    </ChartFrame>
  );
}
