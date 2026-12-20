import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  preview_AILabel as AILabel,
  preview_Button as Button,
  preview_CommandPalette as CommandPalette,
  preview_Content as Content,
  preview_ContentSwitcher as ContentSwitcher,
  preview_DataTable as DataTable,
  preview_Header as Header,
  preview_InlineNotification as InlineNotification,
  preview_KeyFigure as KeyFigure,
  preview_Link as Link,
  preview_ProgressBar as ProgressBar,
  preview_Search as Search,
  preview_Select as Select,
  preview_SeverityIndicator as SeverityIndicator,
  preview_SideNav as SideNav,
  preview_StatusIndicator as StatusIndicator,
  preview_Tag as Tag,
  preview_Tile as Tile,
  preview_useCommandPaletteShortcut as useCommandPaletteShortcut,
  type Command,
  type DataTableHeader,
  type SeverityLevel,
  type StatusKind,
} from '@balxor/react';
import { preview_Banner as Banner, preview_Chart as Chart, preview_NotificationPanel as NotificationPanel, type NotificationItem } from '@balxor/react';
import { preview_Breadcrumb as Breadcrumb, preview_Modal as Modal, preview_OverflowMenu as OverflowMenu, preview_Pagination as Pagination, preview_SidePanel as SidePanel, preview_Tabs as Tabs, preview_Tooltip as Tooltip } from '@balxor/react';
import { preview_Accordion as Accordion, preview_CodeSnippet as CodeSnippet, preview_PropertyList as PropertyList, preview_TreeView as TreeView, type TreeNode } from '@balxor/react';
import { Plus, Download, HardDrive, LayoutDashboard, ListChecks, ShieldAlert } from '@balxor/icons';
import { CreateIncident } from './CreateIncident';
import { preview_AutoRefresh as AutoRefresh, preview_LogViewer as LogViewer, type LogEntry, preview_QueryEditor as QueryEditor, preview_DashboardGrid as DashboardGrid, preview_DonutChart as DonutChart, preview_Heatmap as Heatmap, preview_Meter as Meter, preview_Widget as Widget, type DashboardItem, preview_Sparkline as Sparkline, preview_TimeRangePicker as TimeRangePicker, preview_formatTimeRange as formatTimeRange, type TimeRange } from '@balxor/react';
import { matchesQuery } from './huntQuery';

// Pilot page: Security overview, PAT-001 Overview / Dashboard landing, control size md.
// Severity uses the four levels of CMP-027 (GOV-004 DEC-037). Filters follow PAT-007. All data is sample data.

export type PageState = 'default' | 'loading' | 'empty' | 'error';
type Theme = 'white' | 'g10' | 'g90' | 'g100';
type SeverityFilter = 'all' | 'critical-high' | SeverityLevel;

const RANK: Record<SeverityLevel, number> = { critical: 4, high: 3, medium: 2, low: 1 };
const LEVELS: SeverityLevel[] = ['critical', 'high', 'medium', 'low'];
const LEVEL_LABEL: Record<SeverityLevel, string> = { critical: 'Critical', high: 'High', medium: 'Medium', low: 'Low' };

interface Alert {
  id: string;
  name: string;
  host: string;
  detected: string;
  detectedLabel: string;
  level: SeverityLevel;
  status: string;
  statusKind: StatusKind;
}

const ALERTS: Alert[] = [
  { id: 'a', name: 'Credential dumping (sample rule A)', host: 'host-sample-01', detected: '2026-12-15T09:12', detectedLabel: '15 Dec, 09:12', level: 'critical', status: 'Investigating', statusKind: 'warning' },
  { id: 'b', name: 'Ransomware file activity (sample rule B)', host: 'host-sample-04', detected: '2026-12-15T08:55', detectedLabel: '15 Dec, 08:55', level: 'critical', status: 'Contained', statusKind: 'success' },
  { id: 'c', name: 'Suspicious login location (sample rule C)', host: 'host-sample-07', detected: '2026-12-15T08:40', detectedLabel: '15 Dec, 08:40', level: 'high', status: 'New', statusKind: 'neutral' },
  { id: 'd', name: 'Disabled endpoint protection (sample rule D)', host: 'host-sample-09', detected: '2026-12-15T07:02', detectedLabel: '15 Dec, 07:02', level: 'high', status: 'New', statusKind: 'neutral' },
  { id: 'e', name: 'Outdated TLS version (sample rule E)', host: 'host-sample-12', detected: '2026-12-14T22:05', detectedLabel: '14 Dec, 22:05', level: 'medium', status: 'Investigating', statusKind: 'warning' },
  { id: 'f', name: 'Port scan from internal host (sample rule F)', host: 'host-sample-03', detected: '2026-12-14T17:31', detectedLabel: '14 Dec, 17:31', level: 'low', status: 'New', statusKind: 'neutral' },
];

const HEADERS: DataTableHeader<Alert>[] = [
  { key: 'level', header: 'Severity', sortable: true, sortValue: (r) => RANK[r.level] * 1e13 + Date.parse(r.detected), render: (r) => <SeverityIndicator level={r.level} /> },
  { key: 'name', header: 'Alert', sortable: true },
  { key: 'host', header: 'Host', sortable: true },
  { key: 'detected', header: 'Detected', sortable: true, render: (r) => r.detectedLabel },
  { key: 'status', header: 'Status', sortable: true, render: (r) => <StatusIndicator kind={r.statusKind}>{r.status}</StatusIndicator> },
];

const ASSETS: TreeNode[] = [
  {
    id: 'dc',
    label: 'Data center (sample)',
    children: [
      { id: 'r4', label: 'Rack 4', children: [{ id: 'host-sample-01', label: 'host-sample-01' }, { id: 'host-sample-03', label: 'host-sample-03' }, { id: 'host-sample-04', label: 'host-sample-04' }] },
      { id: 'r5', label: 'Rack 5', children: [{ id: 'host-sample-07', label: 'host-sample-07' }, { id: 'host-sample-09', label: 'host-sample-09' }] },
    ],
  },
  { id: 'office', label: 'Head office (sample)', children: [{ id: 'host-sample-12', label: 'host-sample-12' }] },
];

const rawEvent = (a: { id: string; host: string; detected: string; level: string }) =>
  JSON.stringify({ rule: `sample-rule-${a.id}`, host: a.host, detected: `${a.detected}:04Z`, severity: a.level, sensor: 'endpoint-agent-sample' }, null, 2);

const BY_SEVERITY = [...ALERTS].sort((a, b) => RANK[b.level] - RANK[a.level] || Date.parse(b.detected) - Date.parse(a.detected));

const SENSORS: Array<{ name: string; status: string; kind: StatusKind }> = [
  { name: 'Endpoint agents (sample)', status: '212 of 214 reporting', kind: 'warning' },
  { name: 'Network sensor (sample)', status: 'Reporting', kind: 'success' },
  { name: 'Cloud audit log (sample)', status: 'Reporting', kind: 'success' },
  { name: 'Email gateway (sample)', status: 'Offline since 07:40', kind: 'error' },
];

const THEMES: Array<{ value: Theme; label: string }> = [
  { value: 'white', label: 'White' },
  { value: 'g10', label: 'Gray 10' },
  { value: 'g90', label: 'Gray 90' },
  { value: 'g100', label: 'Gray 100' },
];

const NOTIFICATIONS: NotificationItem[] = [
  { id: 'n1', kind: 'error', unread: true, title: 'Critical alert: credential dumping on host-sample-01', description: 'Assigned to you (sample).', time: '5 min ago' },
  { id: 'n2', kind: 'warning', unread: true, title: 'Email gateway (sample) stopped reporting', time: '42 min ago' },
  { id: 'n3', kind: 'success', title: 'Ransomware file activity on host-sample-04 contained', time: 'Today, 08:58' },
  { id: 'n4', kind: 'info', title: 'Weekly threat report ready', description: 'Covers 7 to 13 December.', time: 'Yesterday' },
];

const SEVERITY_TREND: Record<SeverityLevel, number[]> = {
  critical: [0, 0, 1, 3, 6, 4, 2, 2, 1, 1, 0, 1],
  high: [2, 3, 2, 4, 5, 5, 3, 4, 2, 3, 2, 2],
  medium: [1, 1, 2, 1, 1, 2, 1, 1, 1, 0, 1, 1],
  low: [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 1],
};
const LOG_MESSAGES: Array<[LogEntry['level'], string, string]> = [
  ['info', 'sshd', 'Accepted publickey for svc-backup-sample from 10.0.2.15'],
  ['warn', 'auth', 'Failed password for administrator-sample from 10.0.9.44'],
  ['warn', 'auth', 'Failed password for administrator-sample from 10.0.9.44'],
  ['error', 'edr-agent', 'Process lsass.exe memory read by unsigned binary tool-sample.exe'],
  ['info', 'edr-agent', 'Isolation policy check completed'],
  ['debug', 'kernel', 'Network interface eth0 link up'],
];
function hostLogs(alert: Alert): LogEntry[] {
  const [date, time] = alert.detected.split('T');
  const [h, m] = time.split(':').map(Number);
  return Array.from({ length: 60 }, (_, i) => {
    const [level, source, message] = LOG_MESSAGES[i % LOG_MESSAGES.length];
    const minute = m - 30 + Math.floor(i / 2);
    const stamp = `${date} ${String(h + Math.floor(minute / 60)).padStart(2, '0')}:${String(((minute % 60) + 60) % 60).padStart(2, '0')}:${String((i * 7) % 60).padStart(2, '0')}`;
    return { id: `${alert.id}-${i}`, timestamp: stamp, level, source, message: `${message} on ${alert.host}`, fields: { host: alert.host, pid: String(1200 + i) } };
  });
}
const HUNT_FIELDS = [
  { name: 'host', description: 'Host name', values: ['host-sample-01', 'host-sample-02', 'host-sample-03', 'host-sample-04', 'host-sample-05', 'host-sample-06'] },
  { name: 'severity', description: 'Alert severity', values: ['critical', 'high', 'medium', 'low'] },
  { name: 'status', description: 'Alert status', values: ['Investigating', 'Contained', 'New'] },
  { name: 'rule', description: 'Detection rule name' },
];
const SOURCES = [
  { name: 'Endpoint agents', value: 58 },
  { name: 'Network sensor', value: 24 },
  { name: 'Email gateway', value: 12 },
  { name: 'Cloud audit log', value: 6 },
];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS24 = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, '0')}:00`);
const FAILED_LOGINS = DAYS.map((_, d) => HOURS24.map((__, h) => Math.round((h >= 8 && h <= 18 ? 18 : 3) * (d === 0 ? 2 : d > 4 ? 0.3 : 1) + ((d * 7 + h * 3) % 7))));
const TIME_ZONES = ['Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura', 'UTC'];
const TREND_HOURS = ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'];
const TREND = [
  { name: 'Critical', values: [0, 0, 1, 3, 6, 4, 2, 2, 1, 1, null, 1] },
  { name: 'High', values: [2, 3, 2, 4, 5, 5, 3, 4, 2, 3, null, 2] },
];

const FILTER_LABEL: Record<SeverityFilter, string> = { all: 'All severities', 'critical-high': 'Critical and high', ...LEVEL_LABEL };

const initialState = (): PageState => {
  const s = new URLSearchParams(globalThis.location?.search ?? '').get('state');
  return s === 'loading' || s === 'empty' || s === 'error' ? s : 'default';
};

export function SecurityOverview({ initial }: { initial?: PageState }) {
  const [state, setState] = useState<PageState>(initial ?? initialState);
  const [theme, setTheme] = useState<Theme>('g100');
  const [range, setRange] = useState<TimeRange>({ type: 'relative', duration: '24h' });
  const [timeZone, setTimeZone] = useState('Asia/Jakarta');
  const [refreshEvery, setRefreshEvery] = useState(0);
  const [refreshedAt, setRefreshedAt] = useState(() => new Date());
  const [query, setQuery] = useState('');
  const [severity, setSeverity] = useState<SeverityFilter>('all');
  const [created, setCreated] = useState(false);
  const [sensorNotice, setSensorNotice] = useState(true);
  const [banner, setBanner] = useState(true);
  const [editingLayout, setEditingLayout] = useState(false);
  const [huntDraft, setHuntDraft] = useState('');
  const [hunt, setHunt] = useState('');
  const [layout, setLayout] = useState<DashboardItem[]>([
    { id: 'trend', title: 'Alert trend', width: 8 },
    { id: 'sources', title: 'Alerts by source', width: 4 },
    { id: 'logins', title: 'Failed logins by hour', width: 12 },
  ]);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [contained, setContained] = useState<string[]>([]);
  const [details, setDetails] = useState<Alert | null>(null);
  const [confirm, setConfirm] = useState<Alert | null>(null);
  const [paging, setPaging] = useState({ page: 1, size: 10 });
  const [creating, setCreating] = useState<{ alert?: string } | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-dt-theme', theme);
  }, [theme]);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  useCommandPaletteShortcut(openPalette);

  const loading = state === 'loading';
  const error = state === 'error';
  const ready = state === 'default';

  const rows = useMemo(() => {
    if (!ready) return [];
    const q = query.trim().toLowerCase();
    return BY_SEVERITY.map((a) => (contained.includes(a.id) ? { ...a, status: 'Contained', statusKind: 'success' as StatusKind } : a)).filter((a) => {
      if (severity === 'critical-high' && RANK[a.level] < 3) return false;
      if (severity !== 'all' && severity !== 'critical-high' && a.level !== severity) return false;
      if (hunt && !matchesQuery(hunt, HUNT_FIELDS, { host: a.host, severity: a.level, status: a.status, rule: a.name })) return false;
      return !q || `${a.name} ${a.host}`.toLowerCase().includes(q);
    });
  }, [ready, query, severity, contained, hunt]);
  useEffect(() => setPaging((p) => ({ ...p, page: 1 })), [query, severity, hunt]);
  const pageRows = rows.slice((paging.page - 1) * paging.size, paging.page * paging.size);

  const headers = useMemo<DataTableHeader<Alert>[]>(
    () => [
      ...HEADERS.map((h) =>
        h.key === 'name'
          ? {
              ...h,
              render: (a: Alert) => (
                <button type="button" className="pilot-link-button" onClick={() => setDetails(a)}>
                  {a.name}
                </button>
              ),
            }
          : h,
      ),
      {
        key: 'id',
        header: 'Actions',
        render: (a: Alert) => (
          <OverflowMenu
            label={`Actions for ${a.name}`}
            size="sm"
            items={[
              { label: 'View details', onSelect: () => setDetails(a) },
              { label: 'Contain host', disabled: a.status === 'Contained', onSelect: () => setConfirm(a) },
              { label: 'Close as false positive', danger: true, divider: true },
            ]}
          />
        ),
      },
    ],
    [],
  );

  const count = (level: SeverityLevel) => (ready ? ALERTS.filter((a) => a.level === level).length : 0);
  const updatedText = `Updated ${refreshedAt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
  const widgetStatus = loading ? 'loading' : 'ready';
  const renderWidget = (id: string) => {
    if (id === 'trend')
      return (
        <Widget title="Critical alerts peaked at 08:00" subtitle={`Alerts per 2 hours, ${formatTimeRange(range).toLowerCase()}, sample data`} headingLevel={3} updatedText={updatedText} onRefresh={() => setRefreshedAt(new Date())} expandable>
          <Chart
            type="line"
            title="Critical alerts peaked at 08:00"
            titleHidden
            summary="Critical alerts rose from 0 to 6 between 04:00 and 08:00 and fell back to 1 by 22:00. High alerts stayed between 2 and 5. The 20:00 reading is missing because the email gateway was offline."
            categories={TREND_HOURS}
            series={TREND}
            valueTitle="Alerts"
            height={200}
            loading={loading}
            annotations={[{ index: 3, label: 'Rule update' }]}
          />
        </Widget>
      );
    if (id === 'sources')
      return (
        <Widget title="Most alerts come from endpoint agents" subtitle="Open alerts by source, sample data" headingLevel={3} status={widgetStatus}>
          <DonutChart title="Most alerts come from endpoint agents" titleHidden summary="Endpoint agents raised 58 alerts, the network sensor 24, the email gateway 12 and the cloud audit log 6." totalLabel="Alerts" size={140} data={SOURCES} />
        </Widget>
      );
    return (
      <Widget title="Failed logins peak during Monday working hours" subtitle="Failed logins by day and hour, last 7 days, sample data" headingLevel={3} status={widgetStatus} actions={[{ label: 'View sign-in events', onSelect: () => setQuery('login') }]}>
        <Heatmap title="Failed logins peak during Monday working hours" titleHidden summary="Failed logins are highest on Monday between 08:00 and 18:00 and lowest at weekends." valueLabel="Failed logins" rows={DAYS} columns={HOURS24} values={FAILED_LOGINS} />
      </Widget>
    );
  };
  const figure = (value: number | string) => (ready ? value : state === 'empty' ? 0 : undefined);

  const create = () => setCreated(true);
  const clearFilters = () => {
    setSeverity('all');
    setQuery('');
    setHunt('');
    setHuntDraft('');
  };

  const commands: Command[] = [
    { id: 'create', label: 'Create incident', group: 'Actions', shortcut: 'Ctrl Shift N', run: create },
    { id: 'export', label: 'Export alerts', group: 'Actions', run: () => undefined },
    ...ALERTS.map((a) => ({ id: `host-${a.id}`, label: a.host, group: 'Records' as const, detail: 'Asset', run: () => setQuery(a.host) })),
    { id: 'rules', label: 'Detection rules', group: 'Pages', run: () => undefined },
  ];

  return (
    <>
      <div className="pilot-review" role="region" aria-label="Review control, not part of the product">
        <span className="pilot-review__label">Review control, not part of the product</span>
        <ContentSwitcher
          label="Page state"
          size="sm"
          value={state}
          onChange={setState}
          options={[
            { value: 'default', label: 'Default' },
            { value: 'loading', label: 'Loading' },
            { value: 'empty', label: 'Empty' },
            { value: 'error', label: 'Error' },
          ]}
        />
        <Select label="Theme" inline size="sm" value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
          {THEMES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
        <Link href="?page=contracts">Open the Contracts overview pilot</Link>
        <Link href="?page=services">Open the Service health pilot</Link>
        <Link href="?page=maintenance">Open the Maintenance schedule pilot</Link>
        <Link href="?page=rules">Open the Detection rules pilot</Link>
      </div>

      <Header productName="DTrust Security">
        <Button kind="ghost" size="md" className="pilot-palette-button" onClick={openPalette} aria-keyshortcuts="Control+K Meta+K">
          Search or run a command
        </Button>
        <NotificationPanel
          items={notifications}
          viewAllHref="#notifications"
          onMarkAllRead={() => setNotifications(notifications.map((n) => ({ ...n, unread: false })))}
          onSelect={(item) => setNotifications(notifications.map((n) => (n.id === item.id ? { ...n, unread: false } : n)))}
        />
      </Header>
      {banner && (
        <Banner kind="info" title="Scheduled maintenance." action={<Link href="#status">View status page</Link>} onClose={() => setBanner(false)}>
          Detection rules update on Saturday 19 December, 22:00 to 23:00. Alerts may be delayed by up to 10 minutes.
        </Banner>
      )}

      <div className="dt--shell">
        <SideNav
          label="Security"
          items={[
            { label: 'Overview', href: '#overview', icon: LayoutDashboard, current: true },
            {
              label: 'Investigate',
              icon: ShieldAlert,
              defaultOpen: true,
              items: [
                { label: 'Alerts', href: '#alerts' },
                { label: 'Incidents', href: '#incidents' },
              ],
            },
            { label: 'Assets', href: '#assets', icon: HardDrive },
            { label: 'Detection rules', href: '#rules', icon: ListChecks },
          ]}
          collapsible
        />
        <Content>
          <div className="pilot-page">
            <div className="pilot-page__header">
              <div>
                <Breadcrumb items={[{ label: 'Security', href: '#overview' }]} />
                <h1 className="pilot-page__title">Security overview</h1>
                <p className="pilot-page__description">Open alerts, incidents in progress and the health of the sensors that feed them.</p>
              </div>
              <div className="dt--btn-set">
                <Tooltip label="Downloads the open alerts as a CSV file">
                  <Button kind="secondary" icon={Download} disabled={!ready}>
                    Export alerts
                  </Button>
                </Tooltip>
                <Button kind="primary" icon={Plus} onClick={() => setCreating({})}>
                  Create incident
                </Button>
              </div>
            </div>

            <div className="pilot-page__notifications">
              {created && (
                <InlineNotification kind="success" title="Incident created." onClose={() => setCreated(false)}>
                  This is sample data; no incident was stored.
                </InlineNotification>
              )}
              {error && (
                <InlineNotification kind="error" title="Alerts could not be loaded." actionLabel="Try again" onAction={() => setState('default')}>
                  The detection service did not respond within 30 seconds. New detections are still recorded and appear when the service responds.
                </InlineNotification>
              )}
              {ready && sensorNotice && (
                <InlineNotification kind="warning" title="One sensor is offline." onClose={() => setSensorNotice(false)}>
                  The email gateway (sample) has not reported since 07:40, so phishing alerts may be missing. See Sensor health.
                </InlineNotification>
              )}
            </div>

            <div className="pilot-toolbar">
              <TimeRangePicker value={range} onChange={setRange} timeZones={TIME_ZONES} timeZone={timeZone} onTimeZoneChange={setTimeZone} disabled={!ready} />
              <AutoRefresh interval={refreshEvery} onIntervalChange={setRefreshEvery} onRefresh={() => setRefreshedAt(new Date())} />
              <span className="pilot-toolbar__updated" aria-live="off">
                {updatedText}
              </span>
              <Button kind="ghost" size="md" aria-pressed={editingLayout} onClick={() => setEditingLayout(!editingLayout)} disabled={!ready}>
                {editingLayout ? 'Done editing' : 'Edit layout'}
              </Button>
            </div>

            <section aria-labelledby="summary-heading" aria-busy={loading || undefined}>
              <h2 id="summary-heading" className="dt--visually-hidden">
                Summary
              </h2>
              <div className="pilot-figures">
                <Tile>
                  <KeyFigure label="Critical alerts" loading={loading} value={figure(count('critical'))} />
                </Tile>
                <Tile>
                  <KeyFigure label="High alerts" loading={loading} value={figure(count('high'))} />
                </Tile>
                <Tile>
                  <KeyFigure label="Open incidents" loading={loading} value={figure(3)} />
                </Tile>
                <Tile>
                  <KeyFigure label="Mean time to respond" loading={loading} value={ready ? '42 min' : undefined} />
                </Tile>
              </div>
            </section>

            {!error && state !== 'empty' && (
              <section aria-labelledby="analytics-heading">
                <h2 id="analytics-heading" className="dt--visually-hidden">
                  Analytics
                </h2>
                <DashboardGrid
                  label="Analytics widgets"
                  items={layout}
                  onLayoutChange={setLayout}
                  editing={editingLayout}
                  renderItem={(item) => renderWidget(item.id)}
                />
              </section>
            )}

            <div className="pilot-main">
              <div className="pilot-table">
              <QueryEditor
                label="Hunt query"
                value={huntDraft}
                onChange={setHuntDraft}
                onSubmit={setHunt}
                fields={HUNT_FIELDS}
                history={['severity:critical AND NOT status:Contained', 'host:host-sample-01 OR host:host-sample-04']}
                placeholder="For example: severity:critical AND NOT status:Contained"
                helperText="Fields: host, severity, status and rule. Combine them with AND, OR and NOT."
                disabled={!ready}
              />
              <DataTable
                title="Open alerts"
                description="Sorted by severity, then by detection time."
                headers={headers}
                rows={pageRows}
                loading={loading}
                initialSort={{ key: 'level', direction: 'descending' }}
                toolbar={
                  <>
                    <Search label="Search alerts" placeholder="Search by alert or host" value={query} onChange={setQuery} disabled={!ready} />
                    <Select label="Severity" inline value={severity} onChange={(e) => setSeverity(e.target.value as SeverityFilter)} disabled={!ready}>
                      {(Object.keys(FILTER_LABEL) as SeverityFilter[]).map((f) => (
                        <option key={f} value={f}>
                          {FILTER_LABEL[f]}
                        </option>
                      ))}
                    </Select>
                    {ready && (severity !== 'all' || hunt) && (
                      <div className="pilot-filters" aria-label="Applied filters" role="group">
                        {severity !== 'all' && <Tag color="gray" onDismiss={() => setSeverity('all')}>{FILTER_LABEL[severity]}</Tag>}
                        {hunt && <Tag color="gray" onDismiss={() => { setHunt(''); setHuntDraft(''); }}>{`Query: ${hunt}`}</Tag>}
                      </div>
                    )}
                  </>
                }
                emptyState={
                  error ? (
                    <p className="pilot-empty__text">The list is unavailable until the alerts load. Use Try again in the error message.</p>
                  ) : query || severity !== 'all' || hunt ? (
                    <div className="pilot-empty">
                      <h3 className="pilot-empty__title">No alerts match the filters</h3>
                      <p className="pilot-empty__text">Change the search or the severity, or clear all filters.</p>
                      <Button kind="tertiary" onClick={clearFilters}>
                        Clear all filters
                      </Button>
                    </div>
                  ) : (
                    <div className="pilot-empty">
                      <h3 className="pilot-empty__title">No open alerts</h3>
                      <p className="pilot-empty__text">New alerts appear here as soon as a detection rule matches. Sensor health shows whether every source is reporting.</p>
                    </div>
                  )
                }
              />
              {ready && rows.length > 0 && (
                <Pagination totalItems={rows.length} page={paging.page} pageSize={paging.size} pageSizes={[5, 10, 25]} itemName="alerts" onChange={(page, size) => setPaging({ page, size })} />
              )}
              </div>

              <div className="pilot-side">
                <Tile title="Alerts by severity" headingLevel={2}>
                  {loading ? (
                    <ProgressBar label="Counting alerts" helperText="About 5 seconds" />
                  ) : (
                    <dl className="pilot-dl">
                      {LEVELS.map((l) => (
                        <div key={l} className="pilot-dl__row">
                          <dt>
                            <SeverityIndicator level={l} />
                          </dt>
                          <dd className="pilot-dl__trend">
                            {ready && <Sparkline label={`${LEVEL_LABEL[l]} alerts, last 24 hours: ${SEVERITY_TREND[l].join(', ')}`} values={SEVERITY_TREND[l]} />}
                            {ready ? count(l) : error ? 'Not available' : 0}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </Tile>
                <Tile title="Sensor health" headingLevel={2}>
                  {ready && <Meter label="Endpoint agents reporting" value={212} max={214} valueText="212 of 214" warningAt={213} helperText="Two agents have not reported for over 15 minutes" />}
                  <dl className="pilot-dl">
                    {SENSORS.map((s) => (
                      <div key={s.name} className="pilot-dl__row">
                        <dt>{s.name}</dt>
                        <dd>{ready ? <StatusIndicator kind={s.kind}>{s.status}</StatusIndicator> : 'Not available'}</dd>
                      </div>
                    ))}
                  </dl>
                </Tile>
                <Tile title="Monitored assets" headingLevel={2}>
                  <TreeView
                    label="Monitored assets"
                    nodes={ASSETS}
                    defaultExpanded={['dc', 'r4']}
                    selectedId={query}
                    onSelect={(n) => !n.children && ready && setQuery(n.id)}
                  />
                </Tile>
                {ready && <IncidentSummary />}
              </div>
            </div>
          </div>
          <SidePanel
            open={details !== null}
            onClose={() => setDetails(null)}
            title={details?.name ?? ''}
            subtitle={details ? `${details.host}, detected ${details.detectedLabel}` : undefined}
            actions={
              <>
                <Button kind="secondary" size="lg" onClick={() => setDetails(null)}>
                  Close
                </Button>
                <Button kind="primary" size="lg" onClick={() => { setCreating({ alert: details?.name }); setDetails(null); }}>
                  Create incident
                </Button>
              </>
            }
          >
            {details && (
              <Tabs
                label="Alert details"
                tabs={[
                  {
                    id: 'details',
                    label: 'Details',
                    content: (
                      <div className="pilot-details">
                        <PropertyList
                          items={[
                            { label: 'Severity', value: <SeverityIndicator level={details.level} /> },
                            { label: 'Status', value: <StatusIndicator kind={details.statusKind}>{details.status}</StatusIndicator> },
                            { label: 'Host', value: details.host },
                            { label: 'Detected', value: details.detectedLabel },
                            { label: 'Rule ID', value: `sample-rule-${details.id}`, code: true },
                            { label: 'Assigned to' },
                          ]}
                        />
                        <CodeSnippet label="Containment command">{`dtrust hosts contain --host ${details.host} --reason <reason>`}</CodeSnippet>
                        <Accordion flush items={[{ id: 'raw', title: 'Raw event', content: <CodeSnippet type="multi" label="Raw event">{rawEvent(details)}</CodeSnippet> }]} />
                      </div>
                    ),
                  },
                  { id: 'timeline', label: 'Timeline', content: <p>{details.detectedLabel}: alert raised by the detection rule. No analyst action yet (sample).</p> },
                  { id: 'logs', label: 'Host logs', content: <LogViewer label={`Logs of ${details.host}`} entries={hostLogs(details)} highlight={details.host} height="18rem" /> },
                ]}
              />
            )}
          </SidePanel>
          <Modal
            open={confirm !== null}
            onClose={() => setConfirm(null)}
            kind="danger"
            size="xs"
            label={confirm?.host}
            title="Contain this host?"
            primaryText="Contain host"
            onPrimary={() => {
              if (confirm) setContained([...contained, confirm.id]);
              setConfirm(null);
            }}
          >
            The host loses all network access except to the endpoint agent until an analyst releases it (sample).
          </Modal>
          <CreateIncident
            open={creating !== null}
            alertName={creating?.alert}
            onClose={() => setCreating(null)}
            onCreate={create}
          />
        </Content>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} commands={commands} recent={commands.slice(0, 3)} />
    </>
  );
}

function IncidentSummary() {
  return (
    <section className="dt--tile dt--ai-surface pilot-summary" aria-labelledby="incident-summary">
      <div className="pilot-summary__header">
        <h2 id="incident-summary" className="pilot-summary__title">
          Incident summary
        </h2>
        <AILabel>
          <p className="pilot-p">An AI model read the alerts on this page and wrote the summary. It links each claim to a source.</p>
          <p className="pilot-p">AI-generated content can be wrong. Check it before you act on it.</p>
        </AILabel>
      </div>
      <p className="pilot-p">
        The two critical alerts may be one incident: both hosts were reached from the same internal address within 20 minutes [1]. host-sample-04 is contained; host-sample-01 is still
        under investigation [2].
      </p>
      <StatusIndicator kind="success">Well supported: 2 of 2 claims linked to sources</StatusIndicator>
      <h3 className="pilot-subtitle">Sources</h3>
      <ol className="pilot-list">
        <li>Network sensor (sample), connection log</li>
        <li>Alert history of host-sample-01 and host-sample-04</li>
      </ol>
      <div className="dt--btn-set">
        <Button kind="tertiary" size="sm">
          Merge into one incident
        </Button>
      </div>
    </section>
  );
}
