import { useMemo, useState, type PointerEvent } from 'react';
import { ChartFrame } from './ChartFrame';
import { beside, moveWith, usePlotWidth, type PlotProps } from './ChartPlots';
import { DataTable, type DataTableHeader } from './DataTable';
import { SOUTHEAST_ASIA, WORLD } from './landData';
import { cx, useDtId } from './util';

// CMP-062 Geographic map (FND-008)

export type LocationStatus = 'success' | 'warning' | 'error';

export interface MapLocation {
  id: string;
  /** Such as a site, a city or a country. */
  label: string;
  /** Degrees north. South is negative. */
  latitude: number;
  /** Degrees east. West is negative. */
  longitude: number;
  /** Sets the area of the mark. */
  value?: number;
  /** Sets the color and the shape of the mark. Use it on every location or on none. */
  status?: LocationStatus;
}

export interface GeoMapProps extends Omit<PlotProps, 'height'> {
  locations: MapLocation[];
  area?: 'world' | 'southeast-asia';
  /** Name and unit of the value, such as "Blocked connections". */
  valueTitle?: string;
  formatValue?: (value: number) => string;
  statusLabels?: Partial<Record<LocationStatus, string>>;
  /** Writes the names on the map. A name that would cover another one is left out. */
  showLabels?: boolean;
  /** Opens the details of a location, on a click or with Enter. */
  onSelect?: (location: MapLocation) => void;
}

const AREAS = { world: WORLD, 'southeast-asia': SOUTHEAST_ASIA } as const;
const STATUSES: LocationStatus[] = ['error', 'warning', 'success'];
const LABELS = { success: 'Up', warning: 'Degraded', error: 'Down' } as const;
const MIN_R = 5;

/** Each status has its own shape, so status does not depend on color. */
function Mark({ status, x, y, r }: { status?: LocationStatus; x: number; y: number; r: number }) {
  if (status === 'error') return <rect x={x - r * 0.9} y={y - r * 0.9} width={r * 1.8} height={r * 1.8} />;
  if (status === 'warning') return <path d={`M${x},${y - r * 1.2}L${x + r * 1.2},${y + r * 0.9}L${x - r * 1.2},${y + r * 0.9}Z`} />;
  return <circle cx={x} cy={y} r={r} />;
}

export function GeoMap({
  title,
  titleHidden,
  subtitle,
  summary,
  headingLevel = 3,
  loading = false,
  className,
  locations,
  area = 'world',
  valueTitle = 'Value',
  formatValue = (n) => n.toLocaleString(),
  statusLabels,
  showLabels = false,
  onSelect,
}: GeoMapProps) {
  const id = useDtId('map');
  const [asTable, setAsTable] = useState(false);
  const { ref, width } = usePlotWidth(asTable || loading);
  const [active, setActive] = useState<number | null>(null);
  const map = AREAS[area];
  const unitsWide = (map.east - map.west) * map.unit;
  const unitsHigh = (map.north - map.south) * map.unit;
  const scale = width / unitsWide;
  const height = Math.round(unitsHigh * scale);
  const label = { ...LABELS, ...statusLabels };
  const hasStatus = locations.some((l) => l.status);
  const hasValue = locations.some((l) => l.value !== undefined);
  const largest = Math.max(...locations.map((l) => l.value ?? 0), 1);
  const maxR = Math.max(10, Math.min(24, width / 40));

  // In the order of the arrow keys: the highest value first. It is also the drawing order, so a small mark is never under a large one.
  const points = useMemo(
    () =>
      locations
        .filter((l) => l.longitude >= map.west && l.longitude <= map.east && l.latitude >= map.south && l.latitude <= map.north)
        .sort((a, b) => (b.value ?? 0) - (a.value ?? 0))
        .map((l) => ({
          ...l,
          x: (l.longitude - map.west) * map.unit * scale,
          y: (map.north - l.latitude) * map.unit * scale,
          r: l.value === undefined ? MIN_R : Math.max(MIN_R - 1, Math.sqrt(l.value / largest) * maxR),
        })),
    [locations, map, scale, largest, maxR],
  );
  const outside = locations.length - points.length;

  // Names go to the right of their mark, or to the left at the edge. About 7 pixels per character.
  const names = useMemo(() => {
    if (!showLabels) return [];
    const taken: { x0: number; x1: number; y: number }[] = [];
    return points.flatMap((p) => {
      const w = p.label.length * 7;
      const left = p.x + p.r + 4 + w > width;
      const x0 = left ? p.x - p.r - 4 - w : p.x + p.r + 4;
      const hits = (b: { x0: number; x1: number; y: number }) => x0 < b.x1 && x0 + w > b.x0 && Math.abs(p.y - b.y) < 16;
      const covered = points.some((q) => q.id !== p.id && hits({ x0: q.x - q.r, x1: q.x + q.r, y: q.y }));
      if (covered || taken.some(hits)) return [];
      taken.push({ x0, x1: x0 + w, y: p.y });
      return [{ id: p.id, text: p.label, x: left ? x0 + w : x0, y: p.y, left }];
    });
  }, [points, showLabels, width]);

  const point = active === null ? undefined : points[active];
  const onPointer = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    let best = -1;
    let distance = 12;
    points.forEach((p, i) => {
      const d = Math.hypot(p.x - (e.clientX - box.left), p.y - (e.clientY - box.top)) - p.r;
      if (d <= distance) [best, distance] = [i, d];
    });
    setActive(best < 0 ? null : best);
  };
  const facts = (l: MapLocation) => [l.status && label[l.status], l.value !== undefined && `${valueTitle}: ${formatValue(l.value)}`].filter(Boolean) as string[];
  const headers: DataTableHeader<MapLocation>[] = [
    { key: 'label', header: 'Location', sortable: true },
    ...(hasStatus ? [{ key: 'status' as const, header: 'Status', sortable: true, render: (l: MapLocation) => (l.status ? label[l.status] : '') }] : []),
    ...(hasValue ? [{ key: 'value' as const, header: valueTitle, align: 'end' as const, sortable: true, sortValue: (l: MapLocation) => l.value ?? 0, render: (l: MapLocation) => (l.value === undefined ? '' : formatValue(l.value)) }] : []),
  ];
  return (
    <ChartFrame
      id={id}
      className={cx('dt--geo-map', className)}
      title={title}
      titleHidden={titleHidden}
      subtitle={subtitle}
      summary={summary}
      headingLevel={headingLevel}
      loading={loading}
      asTable={asTable}
      onTableChange={setAsTable}
      table={<DataTable title={`${title}, data`} headers={headers} rows={locations} size="sm" />}
      legend={
        hasStatus && (
          <ul className="dt--geo-map__legend" aria-label="Status">
            {STATUSES.map((s) => (
              <li key={s}>
                <svg width="16" height="16" aria-hidden className={`dt--geo-map__mark dt--geo-map__mark--${s}`}>
                  <Mark status={s} x={8} y={8} r={5} />
                </svg>
                {label[s]}
              </li>
            ))}
          </ul>
        )
      }
    >
      <div className="dt--chart__body" ref={ref}>
        <svg
          className="dt--chart__plot dt--geo-map__plot"
          width={width}
          height={height}
          role="img"
          aria-roledescription="map"
          aria-label={title}
          aria-describedby={`${id}-summary`}
          tabIndex={0}
          style={point && onSelect ? { cursor: 'pointer' } : undefined}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && point && onSelect) {
              e.preventDefault();
              onSelect(point);
            } else moveWith(e, active, points.length, setActive);
          }}
          onClick={() => point && onSelect?.(point)}
          onPointerMove={onPointer}
          onPointerDown={onPointer}
          onPointerLeave={() => setActive(null)}
          onBlur={() => setActive(null)}
        >
          <path className="dt--geo-map__land" d={map.path} transform={`scale(${scale})`} vectorEffect="non-scaling-stroke" />
          {points.map((p) => (
            <g key={p.id} className={cx('dt--geo-map__mark', `dt--geo-map__mark--${p.status ?? 'none'}`, p.id === point?.id && 'dt--geo-map__mark--active')}>
              <Mark status={p.status} x={p.x} y={p.y} r={p.r} />
            </g>
          ))}
          {names.map((n) => (
            <text key={n.id} className="dt--geo-map__label" x={n.x} y={n.y} textAnchor={n.left ? 'end' : 'start'} dominantBaseline="central">
              {n.text}
            </text>
          ))}
        </svg>
        {point && (
          <div className="dt--chart__tooltip dt--geo-map__tooltip" style={{ ...beside(point.x, width, point.r + 8), insetBlockStart: Math.max(0, Math.min(point.y - 16, height - 64)) }} aria-hidden>
            <strong>{point.label}</strong>
            {facts(point).map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
        )}
        <div className="dt--visually-hidden" aria-live="polite">
          {point && [point.label, ...facts(point)].join(', ')}
        </div>
        {outside > 0 && <p className="dt--helper dt--geo-map__outside">{outside === 1 ? '1 location is outside this map. The table lists it.' : `${outside} locations are outside this map. The table lists them.`}</p>}
      </div>
    </ChartFrame>
  );
}
