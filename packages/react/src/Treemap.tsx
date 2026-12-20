import { useMemo, useState, type CSSProperties } from 'react';
import { ChartFrame } from './ChartFrame';
import { beside, moveWith, usePlotWidth, type PlotProps } from './ChartPlots';
import { DataTable, type DataTableHeader } from './DataTable';
import { cx, useDtId } from './util';

// CMP-070 Treemap (FND-008)

export interface TreemapItem {
  id: string;
  label: string;
  value: number;
}

export interface TreemapGroup {
  id: string;
  label: string;
  items: TreemapItem[];
}

export interface TreemapProps extends PlotProps {
  /** One level: the parts of one whole. Use this or `groups`. */
  items?: TreemapItem[];
  /** Two levels: each group is an area with its own parts. */
  groups?: TreemapGroup[];
  /** Name and unit of the value, such as "Log volume (GB)". */
  valueTitle: string;
  /** Title of the column with the groups in the table, such as "Source". */
  groupTitle?: string;
  /** Title of the column with the items in the table, such as "Index". */
  itemTitle?: string;
  formatValue?: (value: number) => string;
  /** Opens the details of an item. */
  onSelect?: (item: TreemapItem) => void;
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const color = (i: number) => `var(--dt-data-viz-categorical-${String((i % 14) + 1).padStart(2, '0')})`;
const sum = (list: { value: number }[]) => list.reduce((a, i) => a + Math.max(0, i.value), 0);
/** Height of the line with the name of a group, and the space around its parts. */
const HEADER = 24;
const GAP = 2;

/** Fills the box with areas in proportion to the values, the largest first, in rows that keep the areas close to a square. */
function squarify<T extends { value: number }>(list: T[], box: Box): Array<T & { box: Box }> {
  const placed: Array<T & { box: Box }> = [];
  let rest = list.filter((i) => i.value > 0).sort((a, b) => b.value - a.value);
  let { x, y, w, h } = box;
  if (w <= 0 || h <= 0) return placed;
  const unit = (w * h) / (sum(rest) || 1);
  while (rest.length) {
    const side = Math.max(1, Math.min(w, h));
    const worst = (row: T[]) => {
      const depth = (sum(row) * unit) / side;
      return Math.max(...row.map((i) => Math.max((i.value * unit) / depth / depth, depth / ((i.value * unit) / depth))));
    };
    let n = 1;
    while (n < rest.length && worst(rest.slice(0, n + 1)) <= worst(rest.slice(0, n))) n += 1;
    const row = rest.slice(0, n);
    rest = rest.slice(n);
    const depth = (sum(row) * unit) / side;
    const across = w >= h;
    let at = 0;
    for (const item of row) {
      const length = (item.value * unit) / depth;
      placed.push({ ...item, box: across ? { x, y: y + at, w: depth, h: length } : { x: x + at, y, w: length, h: depth } });
      at += length;
    }
    if (across) {
      x += depth;
      w -= depth;
    } else {
      y += depth;
      h -= depth;
    }
  }
  return placed;
}

const place = (b: Box): CSSProperties => ({ insetInlineStart: b.x, insetBlockStart: b.y, inlineSize: Math.max(1, b.w), blockSize: Math.max(1, b.h) });

export function Treemap({ title, subtitle, summary, headingLevel = 3, height = 320, loading = false, className, titleHidden, items, groups, valueTitle, groupTitle = 'Group', itemTitle = 'Item', formatValue = (n) => n.toLocaleString(), onSelect }: TreemapProps) {
  const id = useDtId('treemap');
  const [asTable, setAsTable] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const { ref, width } = usePlotWidth(asTable || loading);
  const source = useMemo<TreemapGroup[]>(() => groups ?? [{ id: '', label: '', items: items ?? [] }], [groups, items]);
  const total = source.reduce((a, g) => a + sum(g.items), 0);
  const plan = useMemo(() => {
    const areas = groups
      ? squarify(source.map((g, order) => ({ ...g, order, value: sum(g.items) })), { x: 0, y: 0, w: width, h: height })
      : source.map((g) => ({ ...g, order: 0, value: total, box: { x: 0, y: 0, w: width, h: height } }));
    const cells = areas.flatMap((g) => {
      const top = g.box.h > HEADER * 2 ? HEADER : GAP;
      const inner = groups ? { x: g.box.x + GAP, y: g.box.y + top, w: g.box.w - 2 * GAP, h: g.box.h - top - GAP } : g.box;
      return squarify(g.items, inner).map((i) => ({ ...i, group: g.label, order: g.order }));
    });
    return { areas, cells };
  }, [source, groups, width, height, total]);

  const cell = active === null ? undefined : plan.cells[active];
  const share = (value: number) => `${((value / (total || 1)) * 100).toLocaleString(undefined, { maximumFractionDigits: 1 })}%`;
  const select = (i: TreemapItem) => onSelect?.({ id: i.id, label: i.label, value: i.value });
  type Row = TreemapItem & { group: string; share: number };
  const headers: DataTableHeader<Row>[] = [
    ...(groups ? [{ key: 'group', header: groupTitle, sortable: true } as DataTableHeader<Row>] : []),
    { key: 'label', header: itemTitle, sortable: true },
    { key: 'value', header: valueTitle, align: 'end', sortable: true, sortValue: (r) => r.value, render: (r) => formatValue(r.value) },
    { key: 'share', header: 'Share', align: 'end', sortable: true, render: (r) => share(r.value) },
  ];
  return (
    <ChartFrame
      id={id}
      className={cx('dt--treemap', className)}
      title={title}
      titleHidden={titleHidden}
      subtitle={subtitle}
      summary={summary}
      headingLevel={headingLevel}
      loading={loading}
      asTable={asTable}
      onTableChange={setAsTable}
      table={<DataTable title={`${title}, data`} headers={headers} rows={source.flatMap((g) => g.items.map((i) => ({ ...i, id: `${g.id}/${i.id}`, group: g.label, share: i.value })))} size="sm" />}
    >
      <div className="dt--chart__body" ref={ref}>
        <span className="dt--chart__axis-title">{valueTitle}</span>
        <div
          className="dt--chart__plot dt--treemap__plot"
          style={{ blockSize: height }}
          role="img"
          aria-roledescription="Treemap"
          aria-label={title}
          aria-describedby={`${id}-summary`}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && cell) select(cell);
            else moveWith(e, active, plan.cells.length, setActive);
          }}
          onPointerLeave={() => setActive(null)}
          onBlur={() => setActive(null)}
        >
          {groups &&
            plan.areas.map(
              (g) =>
                g.box.h > HEADER * 2 && (
                  <div key={g.id} className="dt--treemap__group" style={place({ ...g.box, h: HEADER })}>
                    {g.label} <span className="dt--treemap__group-value">{formatValue(g.value)}</span>
                  </div>
                ),
            )}
          {plan.cells.map((c, i) => (
            <div
              key={`${c.group}/${c.id}`}
              className={cx('dt--treemap__cell', onSelect && 'dt--treemap__cell--link', active === i && 'dt--treemap__cell--active')}
              style={{ ...place(c.box), '--treemap-color': color(c.order) } as CSSProperties}
              onPointerEnter={() => setActive(i)}
              onClick={() => select(c)}
            >
              {c.box.w >= 56 && c.box.h >= 28 && (
                <>
                  <span className="dt--treemap__label">{c.label}</span>
                  {c.box.h >= 48 && <span className="dt--treemap__label">{formatValue(c.value)}</span>}
                </>
              )}
            </div>
          ))}
        </div>
        {cell && (
          <div className="dt--chart__tooltip" style={{ ...beside(cell.box.x + cell.box.w / 2, width, 16), insetBlockStart: Math.max(0, Math.min(cell.box.y + cell.box.h / 2, height - 72)) }} aria-hidden>
            <strong>{cell.label}</strong>
            <span>
              {formatValue(cell.value)}, {share(cell.value)} of the total
            </span>
            {cell.group && <span>{cell.group}</span>}
          </div>
        )}
        <div className="dt--visually-hidden" aria-live="polite">
          {cell && [cell.label, cell.group, formatValue(cell.value), `${share(cell.value)} of the total`].filter(Boolean).join(', ')}
        </div>
      </div>
    </ChartFrame>
  );
}
