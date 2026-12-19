import { BrickWall, CircleCheck, CircleX, Cloud, Database, Globe, Layers, Monitor, Network, Router, Server, TriangleAlert, Wifi, type Icon } from '@balxor/icons';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Button } from './Button';
import { DataTable, type DataTableHeader } from './DataTable';
import { cx, useDtId } from './util';

// Shared drawing for CMP-048 Service map and CMP-049 Network topology: nodes in layers from left to right, laid out
// by ELK (elkjs, approved in ENG-002), links between them, keyboard movement along the links, and a table view.

export type GraphStatus = 'normal' | 'warning' | 'error' | 'unknown';

export interface GraphNode {
  id: string;
  label: string;
  /** Kind of node, such as "database" or "firewall". Sets the icon. */
  kind?: string;
  status?: GraphStatus;
  /** One short line, such as "120 rpm, 0.4% errors". */
  detail?: string;
  /** Column from the left, starting at 0. Computed from the links when left out. */
  layer?: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  /** Such as "45 rpm" or "62% used". */
  label?: string;
  status?: GraphStatus;
}

const STATUS_NAME: Record<GraphStatus, string> = {
  normal: 'Normal',
  warning: 'Warning',
  error: 'Error',
  unknown: 'Unknown',
};
const STATUS_ICON: Record<GraphStatus, Icon | null> = {
  normal: CircleCheck,
  warning: TriangleAlert,
  error: CircleX,
  unknown: null,
};

const NODE_W = 200;
const NODE_H = 56;
const COL_GAP = 80;
const ROW_GAP = 24;
const PAD = 16;

interface Point {
  x: number;
  y: number;
}
interface Placed {
  x: number;
  y: number;
  col: number;
  row: number;
}
interface RoutedEdge {
  points: Point[];
  label?: Point;
}
export interface GraphLayout {
  pos: Map<string, Placed>;
  cols: Map<number, GraphNode[]>;
  edges: Map<string, RoutedEdge>;
  width: number;
  height: number;
}

const edgeKey = (e: GraphEdge) => `${e.from}->${e.to}`;

/**
 * Lays the graph out with ELK, the layered algorithm, from left to right (ENG-002 approves elkjs for flow and topology
 * layout). Links are routed orthogonally. A node with `layer` is kept in that
 * layer. Without direction, each link runs from the lower to the higher layer so tiers stay in order.
 */
export async function layoutGraph(nodes: GraphNode[], edges: GraphEdge[], directed: boolean): Promise<GraphLayout> {
  const { default: ELK } = await import('elkjs/lib/elk.bundled.js');
  type ElkNode = import('elkjs/lib/elk-api').ElkNode;
  const elk = new ELK();
  const layerOf = new Map(nodes.map((n) => [n.id, n.layer]));
  const fixed = nodes.some((n) => n.layer !== undefined);
  const known = new Set(nodes.map((n) => n.id));
  const list = edges.filter((e) => known.has(e.from) && known.has(e.to));
  const input: ElkNode = {
    id: 'root',
    layoutOptions: {
      'elk.algorithm': 'layered',
      'elk.direction': 'RIGHT',
      'elk.edgeRouting': 'ORTHOGONAL',
      'elk.padding': `[top=${PAD},left=${PAD},bottom=${PAD},right=${PAD}]`,
      'elk.spacing.nodeNode': String(ROW_GAP),
      'elk.layered.spacing.nodeNodeBetweenLayers': String(COL_GAP),
      'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX',
      'elk.layered.considerModelOrder.strategy': 'NODES_AND_EDGES',
      ...(fixed ? { 'elk.layered.layering.strategy': 'INTERACTIVE' } : {}),
    },
    children: nodes.map((n, i) => ({
      id: n.id,
      width: NODE_W,
      height: NODE_H,
      // With the interactive layering, ELK reads layers from the x position it is given.
      ...(fixed ? { x: (n.layer ?? 0) * (NODE_W + COL_GAP), y: i * (NODE_H + ROW_GAP) } : {}),
    })),
    edges: list.map((e) => {
      const flip = !directed && (layerOf.get(e.from) ?? 0) > (layerOf.get(e.to) ?? 0);
      return {
        id: edgeKey(e),
        sources: [flip ? e.to : e.from],
        targets: [flip ? e.from : e.to],
      };
    }),
  };
  const graph = await elk.layout(input);

  const pos = new Map<string, Placed>();
  const xs = [...new Set((graph.children ?? []).map((c) => Math.round(c.x ?? 0)))].sort((a, b) => a - b);
  const cols = new Map<number, GraphNode[]>();
  for (const c of graph.children ?? []) {
    const col = xs.indexOf(Math.round(c.x ?? 0));
    pos.set(c.id, { x: c.x ?? 0, y: c.y ?? 0, col, row: 0 });
  }
  for (const n of nodes) {
    const p = pos.get(n.id);
    if (p) cols.set(p.col, [...(cols.get(p.col) ?? []), n]);
  }
  for (const [, list2] of cols) {
    list2.sort((a, b) => pos.get(a.id)!.y - pos.get(b.id)!.y);
    list2.forEach((n, row) => (pos.get(n.id)!.row = row));
  }
  const routed = new Map<string, RoutedEdge>();
  for (const e of graph.edges ?? []) {
    const sec = e.sections?.[0];
    if (!sec) continue;
    const points = [sec.startPoint, ...(sec.bendPoints ?? []), sec.endPoint];
    // A label sits above the middle of the longest horizontal stretch of its route. Labels stay out of the ELK graph on
    // purpose: ELK gives a labeled link a layer of its own, which pulls nodes of one depth out of line.
    let best = { len: -1, x: 0, y: 0 };
    for (let k = 1; k < points.length; k++) {
      const [a, b] = [points[k - 1], points[k]];
      const len = a.y === b.y ? Math.abs(b.x - a.x) : 0;
      if (len > best.len) best = { len, x: (a.x + b.x) / 2, y: a.y };
    }
    routed.set(e.id, { points, label: { x: best.x, y: best.y - 4 } });
  }
  return {
    pos,
    cols,
    edges: routed,
    width: Math.ceil(graph.width ?? 0),
    height: Math.ceil(graph.height ?? 0),
  };
}

/** Rounds the corners of an orthogonal route. */
function routePath(points: Point[], radius = 8) {
  if (points.length < 3) return points.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' ');
  let d = `M${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [a, b, c] = [points[i - 1], points[i], points[i + 1]];
    const r = Math.min(radius, Math.hypot(b.x - a.x, b.y - a.y) / 2, Math.hypot(c.x - b.x, c.y - b.y) / 2);
    const inX = b.x - Math.sign(b.x - a.x) * r;
    const inY = b.y - Math.sign(b.y - a.y) * r;
    const outX = b.x + Math.sign(c.x - b.x) * r;
    const outY = b.y + Math.sign(c.y - b.y) * r;
    d += ` L${inX},${inY} Q${b.x},${b.y} ${outX},${outY}`;
  }
  const last = points[points.length - 1];
  return `${d} L${last.x},${last.y}`;
}

export interface TopologyProps {
  title: string;
  /** One or two sentences on what the map shows, for assistive technology. */
  summary: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
  selectedId?: string | null;
  onSelect?: (node: GraphNode) => void;
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

interface TopologyConfig {
  kindIcons: Record<string, Icon>;
  kindNames: Record<string, string>;
  /** Links have a direction, such as calls from one service to another. */
  directed: boolean;
  nodeNoun: string;
  outLabel: string;
  inLabel: string;
  roleDescription: string;
}

export function Topology({ title, summary, nodes, edges, selectedId = null, onSelect, headingLevel = 3, className, config }: TopologyProps & { config: TopologyConfig }) {
  const id = useDtId('graph');
  const Heading = `h${headingLevel}` as const;
  const [asTable, setAsTable] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [focusId, setFocusId] = useState(nodes[0]?.id ?? '');
  const svg = useRef<SVGSVGElement>(null);
  const pending = useRef(false);

  const [layout, setLayout] = useState<GraphLayout | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let current = true;
    setFailed(false);
    layoutGraph(nodes, edges, config.directed).then(
      (l) => {
        if (current) setLayout(l);
      },
      () => {
        // The layout code could not be loaded or ELK failed. The table view still shows every node and link.
        if (current) setFailed(true);
      },
    );
    return () => {
      current = false;
    };
  }, [nodes, edges, config.directed]);

  const outs = (nid: string) => edges.filter((e) => e.from === nid || (!config.directed && e.to === nid)).map((e) => (e.from === nid ? e.to : e.from));
  const ins = (nid: string) => (config.directed ? edges.filter((e) => e.to === nid).map((e) => e.from) : []);
  const name = (nid: string) => nodes.find((n) => n.id === nid)?.label ?? nid;
  const describe = (n: GraphNode) => {
    const parts = [n.label, config.kindNames[n.kind ?? ''] ?? '', STATUS_NAME[n.status ?? 'unknown'], n.detail ?? ''];
    const o = outs(n.id);
    const i = ins(n.id);
    if (o.length) parts.push(`${config.outLabel} ${o.map(name).join(', ')}`);
    if (i.length) parts.push(`${config.inLabel} ${i.map(name).join(', ')}`);
    return parts.filter(Boolean).join('. ');
  };

  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    svg.current?.querySelector<SVGGElement>(`[data-node="${CSS.escape(focusId)}"]`)?.focus();
  });
  const go = (nid: string | undefined) => {
    if (!nid) return;
    setFocusId(nid);
    setActive(nid);
    pending.current = true;
  };
  const onKey = (e: KeyboardEvent, n: GraphNode) => {
    if (!layout) return;
    const p = layout.pos.get(n.id)!;
    const col = layout.cols.get(p.col) ?? [];
    const nearest = (ids: string[]) => ids.sort((a, b) => Math.abs(layout.pos.get(a)!.y - p.y) - Math.abs(layout.pos.get(b)!.y - p.y))[0];
    const right = outs(n.id).filter((t) => layout.pos.get(t)!.col > p.col);
    const left = [...ins(n.id), ...outs(n.id)].filter((t) => layout.pos.get(t)!.col < p.col);
    const map: Record<string, string | undefined> = {
      ArrowDown: col[p.row + 1]?.id,
      ArrowUp: col[p.row - 1]?.id,
      ArrowRight: nearest(right) ?? layout.cols.get(p.col + 1)?.[0]?.id,
      ArrowLeft: nearest(left) ?? layout.cols.get(p.col - 1)?.[0]?.id,
      Home: nodes[0]?.id,
      End: nodes[nodes.length - 1]?.id,
    };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key]);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect?.(n);
    } else if (e.key === 'Escape') {
      setActive(null);
    }
  };

  const linked = (nid: string) => active === null || nid === active || outs(active).includes(nid) || ins(active).includes(nid);
  const edgeLinked = (e: GraphEdge) => active === null || e.from === active || e.to === active;
  const tableRows = nodes.map((n) => ({
    id: n.id,
    name: n.label,
    kind: config.kindNames[n.kind ?? ''] ?? '',
    status: STATUS_NAME[n.status ?? 'unknown'],
    detail: n.detail ?? '',
    out: outs(n.id).map(name).join(', '),
    in: ins(n.id).map(name).join(', '),
  }));
  type TRow = (typeof tableRows)[number];
  const headers: DataTableHeader<TRow>[] = [
    { key: 'name', header: config.nodeNoun, sortable: true },
    { key: 'kind', header: 'Kind', sortable: true },
    { key: 'status', header: 'Status', sortable: true },
    { key: 'detail', header: 'Detail' },
    {
      key: 'out',
      header: config.outLabel.charAt(0).toUpperCase() + config.outLabel.slice(1),
    },
    ...(config.directed
      ? [
          {
            key: 'in' as const,
            header: config.inLabel.charAt(0).toUpperCase() + config.inLabel.slice(1),
          },
        ]
      : []),
  ];

  return (
    <figure className={cx('dt--chart', 'dt--graph', className)} aria-labelledby={`${id}-title`}>
      <div className="dt--chart__header">
        <Heading id={`${id}-title`} className="dt--chart__title">
          {title}
        </Heading>
        <Button kind="ghost" size="sm" aria-pressed={asTable} onClick={() => setAsTable(!asTable)}>
          {asTable ? 'View as map' : 'View as table'}
        </Button>
      </div>
      <p id={`${id}-summary`} className="dt--visually-hidden">
        {summary} Use the arrow keys to follow the links and Enter to select.
      </p>
      {asTable ? (
        <DataTable title={`${title}, data`} size="sm" headers={headers} rows={tableRows} />
      ) : (
        <div className="dt--graph__scroller" aria-busy={layout || failed ? undefined : true}>
          {!layout ? (
            failed ? (
              <p className="dt--graph__error" role="alert">
                The map could not be drawn. Use View as table, or reload the page.
              </p>
            ) : (
              <div className="dt--graph__pending">
                <span className="dt--skeleton dt--graph__skeleton" aria-hidden="true" />
              </div>
            )
          ) : (
            <svg
              ref={svg}
              style={{
                inlineSize: '100%',
                maxInlineSize: layout.width,
                minInlineSize: layout.width * 0.75,
                blockSize: 'auto',
              }}
              viewBox={`0 0 ${layout.width} ${layout.height}`}
              role="group"
              aria-roledescription={config.roleDescription}
              aria-labelledby={`${id}-title`}
              aria-describedby={`${id}-summary`}
              className="dt--graph__plot"
            >
              {config.directed && (
                <defs>
                  <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="8" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
                    <path d="M0,0 L8,4 L0,8 z" className="dt--graph__arrow" />
                  </marker>
                </defs>
              )}
              {edges.map((e) => {
                const route = layout.edges.get(edgeKey(e));
                if (!route) return null;
                return (
                  <g key={edgeKey(e)} className={cx('dt--graph__edge', `dt--graph__edge--${e.status ?? 'normal'}`, !edgeLinked(e) && 'dt--graph__faded')} aria-hidden>
                    <path d={routePath(route.points)} markerEnd={config.directed ? `url(#${id}-arrow)` : undefined} />
                    {e.label && route.label && (
                      <text x={route.label.x} y={route.label.y} textAnchor="middle" className="dt--graph__edge-label">
                        {e.label}
                      </text>
                    )}
                  </g>
                );
              })}
              {nodes.map((n) => {
                const p = layout.pos.get(n.id);
                if (!p) return null;
                const status = n.status ?? 'unknown';
                const KindIcon = config.kindIcons[n.kind ?? ''] as Icon | undefined;
                const StatusIcon = STATUS_ICON[status] as Icon | null;
                return (
                  <g
                    key={n.id}
                    data-node={n.id}
                    role="button"
                    tabIndex={n.id === focusId ? 0 : -1}
                    aria-label={describe(n)}
                    aria-pressed={onSelect ? selectedId === n.id : undefined}
                    className={cx('dt--graph__node', `dt--graph__node--${status}`, selectedId === n.id && 'dt--graph__node--selected', !linked(n.id) && 'dt--graph__faded')}
                    transform={`translate(${p.x},${p.y})`}
                    onKeyDown={(e) => onKey(e, n)}
                    onFocus={() => {
                      setFocusId(n.id);
                      setActive(n.id);
                    }}
                    onBlur={() => setActive(null)}
                    onPointerEnter={() => setActive(n.id)}
                    onPointerLeave={() => setActive(null)}
                    onClick={() => {
                      setFocusId(n.id);
                      onSelect?.(n);
                    }}
                  >
                    <rect width={NODE_W} height={NODE_H} className="dt--graph__box" />
                    {KindIcon && <KindIcon x={12} y={12} width={16} height={16} className="dt--graph__kind" aria-hidden />}
                    <text x={KindIcon ? 36 : 12} y={24} className="dt--graph__label">
                      {n.label.length > 18 ? `${n.label.slice(0, 17)}…` : n.label}
                    </text>
                    <text x={KindIcon ? 36 : 12} y={42} className="dt--graph__detail">
                      {(n.detail ?? STATUS_NAME[status]).slice(0, 24)}
                    </text>
                    {StatusIcon && <StatusIcon x={NODE_W - 28} y={12} width={16} height={16} className="dt--graph__status" aria-hidden />}
                  </g>
                );
              })}
            </svg>
          )}
        </div>
      )}
    </figure>
  );
}

// CMP-048 Service map

const SERVICE_CONFIG: TopologyConfig = {
  kindIcons: {
    service: Server,
    database: Database,
    queue: Layers,
    external: Globe,
  },
  kindNames: {
    service: 'Service',
    database: 'Database',
    queue: 'Queue',
    external: 'External service',
  },
  directed: true,
  nodeNoun: 'Service',
  outLabel: 'calls',
  inLabel: 'called by',
  roleDescription: 'service map',
};

/** Nodes are services, databases, queues and external services (`kind`). Edges are calls, from caller to callee. */
export function ServiceMap(props: TopologyProps) {
  return <Topology {...props} config={SERVICE_CONFIG} />;
}

// CMP-049 Network topology

const NETWORK_CONFIG: TopologyConfig = {
  kindIcons: {
    internet: Cloud,
    firewall: BrickWall,
    router: Router,
    switch: Network,
    server: Server,
    workstation: Monitor,
    'access-point': Wifi,
  },
  kindNames: {
    internet: 'Internet',
    firewall: 'Firewall',
    router: 'Router',
    switch: 'Switch',
    server: 'Server',
    workstation: 'Workstation',
    'access-point': 'Access point',
  },
  directed: false,
  nodeNoun: 'Device',
  outLabel: 'connected to',
  inLabel: '',
  roleDescription: 'network topology',
};

export interface NetworkLink extends GraphEdge {
  /** Percent of the link capacity in use. Sets the label and, from the limits, the status. */
  utilization?: number;
}

export interface NetworkTopologyProps extends Omit<TopologyProps, 'edges'> {
  edges: NetworkLink[];
  /** Utilization in percent from which a link is a warning and an error. */
  warningAt?: number;
  errorAt?: number;
}

/** Nodes are devices (`kind`), placed in tiers with `layer`, such as internet 0, firewall 1, core 2, access 3, hosts 4. Links have no direction. */
export function NetworkTopology({ edges, warningAt = 70, errorAt = 90, ...props }: NetworkTopologyProps) {
  const links = edges.map((e) =>
    e.utilization === undefined
      ? e
      : {
          ...e,
          label: e.label ?? `${Math.round(e.utilization)}% used`,
          status: e.status ?? (e.utilization >= errorAt ? ('error' as const) : e.utilization >= warningAt ? ('warning' as const) : ('normal' as const)),
        },
  );
  return <Topology {...props} edges={links} config={NETWORK_CONFIG} />;
}
