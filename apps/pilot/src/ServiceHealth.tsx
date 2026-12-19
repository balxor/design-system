import { useEffect, useMemo, useState } from 'react';
import {
  preview_Breadcrumb as Breadcrumb,
  preview_Content as Content,
  preview_Header as Header,
  preview_Link as Link,
  preview_PropertyList as PropertyList,
  preview_Select as Select,
  preview_SideNav as SideNav,
} from '@balxor/react';
import { preview_DataTableAdvanced as DataTableAdvanced, preview_HeaderUserMenu as HeaderUserMenu, preview_Slider as Slider, preview_TextArea as TextArea, preview_ToastProvider as ToastProvider, preview_useToast as useToast, type DataTableAdvancedHeader, preview_NetworkTopology as NetworkTopology, preview_ServiceMap as ServiceMap, preview_UptimeBar as UptimeBar, preview_UptimeLegend as UptimeLegend, type UptimePeriod, preview_TimeRangePicker as TimeRangePicker, preview_TraceWaterfall as TraceWaterfall, preview_Widget as Widget, preview_formatDuration as formatDuration, preview_formatTimeRange as formatTimeRange, type GraphEdge, type GraphNode, type NetworkLink, type TimeRange, type TraceSpan } from '@balxor/react';

// Pilot: Service health, an application and network monitoring page (GOV-004 DEC-053). All data is sample data.

type Theme = 'white' | 'g10' | 'g90' | 'g100';
const THEMES: Array<{ value: Theme; label: string }> = [
  { value: 'white', label: 'White' },
  { value: 'g10', label: 'Gray 10' },
  { value: 'g90', label: 'Gray 90' },
  { value: 'g100', label: 'Gray 100' },
];

const SERVICES: GraphNode[] = [
  { id: 'web', label: 'web-sample', kind: 'service', status: 'normal', detail: '410 rpm, 0.1% errors' },
  { id: 'checkout', label: 'checkout-sample', kind: 'service', status: 'warning', detail: '96 rpm, p95 1.2 s' },
  { id: 'search', label: 'search-sample', kind: 'service', status: 'normal', detail: '240 rpm, p95 120 ms' },
  { id: 'payments', label: 'payments-sample', kind: 'service', status: 'error', detail: '90 rpm, 6% errors' },
  { id: 'inventory', label: 'inventory-sample', kind: 'service', status: 'normal', detail: '150 rpm' },
  { id: 'orders-db', label: 'orders-db', kind: 'database', status: 'normal', detail: 'PostgreSQL' },
  { id: 'events', label: 'events-queue', kind: 'queue', status: 'normal', detail: '1.2k messages/min' },
  { id: 'provider', label: 'payment-provider', kind: 'external', status: 'error', detail: 'Timeouts since 09:02' },
];
const CALLS: GraphEdge[] = [
  { from: 'web', to: 'checkout', label: '96 rpm' },
  { from: 'web', to: 'search', label: '240 rpm' },
  { from: 'checkout', to: 'payments', label: '90 rpm', status: 'warning' },
  { from: 'checkout', to: 'inventory', label: '96 rpm' },
  { from: 'checkout', to: 'orders-db' },
  { from: 'inventory', to: 'events' },
  { from: 'payments', to: 'provider', label: '6% errors', status: 'error' },
];
const TRACE: TraceSpan[] = [
  { id: 't1', name: 'POST /api/checkout', service: 'web-sample', start: 0, duration: 1240 },
  { id: 't2', parentId: 't1', name: 'placeOrder', service: 'checkout-sample', start: 8, duration: 1210 },
  { id: 't3', parentId: 't2', name: 'reserveItems', service: 'inventory-sample', start: 20, duration: 85 },
  { id: 't4', parentId: 't3', name: 'publish item.reserved', service: 'events-queue', start: 70, duration: 6 },
  { id: 't5', parentId: 't2', name: 'INSERT orders', service: 'orders-db', start: 110, duration: 32 },
  { id: 't6', parentId: 't2', name: 'charge', service: 'payments-sample', start: 150, duration: 1050, status: 'error' },
  { id: 't7', parentId: 't6', name: 'POST /v1/charges', service: 'payment-provider', start: 160, duration: 1000, status: 'error' },
  { id: 't8', parentId: 't6', name: 'retry POST /v1/charges', service: 'payment-provider', start: 1165, duration: 30 },
];

const DEVICES: GraphNode[] = [
  { id: 'isp', label: 'ISP uplink (sample)', kind: 'internet', status: 'normal', detail: '10 Gbit/s', layer: 0 },
  { id: 'fw', label: 'fw-sample-01', kind: 'firewall', status: 'normal', detail: 'CPU 38%', layer: 1 },
  { id: 'rt', label: 'rt-sample-01', kind: 'router', status: 'normal', detail: 'Packet loss 0%', layer: 2 },
  { id: 'core', label: 'core-sw-sample', kind: 'switch', status: 'warning', detail: '2 ports with errors', layer: 3 },
  { id: 'h1', label: 'host-sample-01', kind: 'server', status: 'normal', detail: 'web-sample', layer: 4 },
  { id: 'h2', label: 'host-sample-02', kind: 'server', status: 'normal', detail: 'checkout-sample', layer: 4 },
  { id: 'h3', label: 'host-sample-03', kind: 'server', status: 'error', detail: 'payments-sample', layer: 4 },
  { id: 'ap', label: 'ap-sample-02', kind: 'access-point', status: 'normal', detail: '42 clients', layer: 4 },
];
const LINKS: NetworkLink[] = [
  { from: 'isp', to: 'fw', utilization: 41 },
  { from: 'fw', to: 'rt', utilization: 44 },
  { from: 'rt', to: 'core', utilization: 58 },
  { from: 'core', to: 'h1', utilization: 22 },
  { from: 'core', to: 'h2', utilization: 31 },
  { from: 'core', to: 'h3', utilization: 93 },
  { from: 'core', to: 'ap', utilization: 74 },
];

const DAYS = Array.from({ length: 30 }, (_, i) => `${i < 14 ? i + 17 : i - 13} ${i < 14 ? 'Nov' : 'Dec'}`);
const uptime = (down: Record<number, string>, degraded: Record<number, string> = {}, maintenance: Record<number, string> = {}): UptimePeriod[] =>
  DAYS.map((label, i) =>
    down[i] ? { label, status: 'down', detail: down[i] } : degraded[i] ? { label, status: 'degraded', detail: degraded[i] } : maintenance[i] ? { label, status: 'maintenance', detail: maintenance[i] } : { label, status: 'up' },
  );
const AVAILABILITY = [
  { label: 'web-sample', uptime: 99.98, periods: uptime({}, { 21: 'Slow responses for 25 min' }) },
  { label: 'checkout-sample', uptime: 99.71, periods: uptime({ 29: '58 min down' }, { 28: 'Slow responses for 2 h' }, { 10: 'Planned database upgrade' }) },
  { label: 'payments-sample', uptime: 99.12, periods: uptime({ 3: '1 h 40 min down', 29: '3 h 10 min down' }, { 28: 'Provider timeouts' }) },
  { label: 'search-sample', uptime: 100, periods: uptime({}) },
];

type Host = { id: string; name: string; service: string; site: string; cpu: number; memory: number; status: string; kernel: string };
const HOSTS: Host[] = Array.from({ length: 14 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0');
  const services = ['web-sample', 'checkout-sample', 'payments-sample', 'search-sample', 'inventory-sample', 'orders-db', 'events-queue'];
  const cpu = i === 2 ? 94 : (17 + i * 11) % 80;
  return { id: `host-${n}`, name: `host-sample-${n}`, service: services[i % services.length], site: i % 3 ? 'Jakarta (sample)' : 'Surabaya (sample)', cpu, memory: (31 + i * 9) % 90, status: cpu >= 90 ? 'Critical' : cpu >= 70 ? 'Warning' : 'Normal', kernel: `6.8.0-${40 + i}` };
});
const HOST_HEADERS: DataTableAdvancedHeader<Host>[] = [
  { key: 'name', header: 'Host', sortable: true, required: true },
  { key: 'service', header: 'Service', sortable: true },
  { key: 'site', header: 'Site', sortable: true },
  { key: 'status', header: 'Status', sortable: true },
  { key: 'cpu', header: 'CPU', align: 'end', sortable: true, sortValue: (h) => h.cpu, render: (h) => `${h.cpu}%` },
  { key: 'memory', header: 'Memory', align: 'end', sortable: true, sortValue: (h) => h.memory, render: (h) => `${h.memory}%`, hiddenByDefault: true },
];

export function ServiceHealth() {
  return (
    <ToastProvider>
      <ServiceHealthPage />
    </ToastProvider>
  );
}

function ServiceHealthPage() {
  const toast = useToast();
  const [threshold, setThreshold] = useState(70);
  const [note, setNote] = useState('');
  const hosts = useMemo(() => HOSTS.map((h) => ({ ...h, status: h.cpu >= 90 ? 'Critical' : h.cpu >= threshold ? 'Warning' : 'Normal' })), [threshold]);
  const [theme, setTheme] = useState<Theme>('g100');
  const [range, setRange] = useState<TimeRange>({ type: 'relative', duration: '1h' });
  const [service, setService] = useState<string | null>('checkout');
  const [span, setSpan] = useState<TraceSpan | null>(TRACE[5]);
  useEffect(() => {
    document.documentElement.setAttribute('data-dt-theme', theme);
  }, [theme]);
  const selected = SERVICES.find((s) => s.id === service) ?? null;
  const serviceOrder = useMemo(() => SERVICES.map((s) => s.label), []);

  return (
    <>
      <div className="pilot-review" role="region" aria-label="Review control, not part of the product">
        <span className="pilot-review__label">Review control, not part of the product</span>
        <Select label="Theme" inline size="sm" value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
          {THEMES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
        <Link href="?">Open the Security overview pilot</Link>
      </div>
      <Header productName="DTrust Observability">
        <HeaderUserMenu
          name="Rina Hartono (sample)"
          detail="Site reliability engineer"
          items={[
            { label: 'Profile', href: '#profile' },
            { label: 'Notification settings', href: '#notification-settings' },
            { label: 'Sign out', divider: true, onSelect: () => toast.show({ kind: 'info', title: 'Signing out is not part of this pilot' }) },
          ]}
        />
      </Header>
      <div className="dt--shell">
        <SideNav
          label="Observability"
          items={[
            { label: 'Service health', href: '#services', current: true },
            { label: 'Traces', href: '#traces' },
            { label: 'Logs', href: '#logs' },
            { label: 'Network', href: '#network' },
          ]}
        />
        <Content>
          <div className="pilot-page">
            <div className="pilot-page__header">
              <div>
                <Breadcrumb items={[{ label: 'Observability', href: '#services' }]} />
                <h1 className="pilot-page__title">Service health</h1>
              </div>
              <TimeRangePicker value={range} onChange={setRange} />
            </div>

            <ServiceMap
              title="Checkout slows down because payments time out"
              summary="Eight services. The payment provider times out, so payments-sample fails 6% of calls and checkout-sample is slow. Other services are normal."
              nodes={SERVICES}
              edges={CALLS}
              selectedId={service}
              onSelect={(n) => setService(n.id)}
              headingLevel={2}
            />

            {selected && (
              <div className="pilot-split">
                <Widget title={`Slowest trace through ${selected.label}`} subtitle={`${formatTimeRange(range)}, sample data`} headingLevel={2}>
                  <TraceWaterfall label="Trace of POST /api/checkout" spans={TRACE} services={serviceOrder} selectedId={span?.id} onSelect={setSpan} />
                </Widget>
                <Widget title="Span details" headingLevel={2} status={span ? 'ready' : 'empty'} emptyText="Select a span in the trace to see its details.">
                  {span && (
                    <PropertyList
                      items={[
                        { label: 'Operation', value: span.name, code: true },
                        { label: 'Service', value: span.service },
                        { label: 'Start', value: `${formatDuration(span.start)} after the trace start` },
                        { label: 'Duration', value: formatDuration(span.duration) },
                        { label: 'Status', value: span.status === 'error' ? 'Error: provider did not answer within 1 s' : 'OK' },
                      ]}
                    />
                  )}
                </Widget>
              </div>
            )}

            <Widget title="Payments is below its availability target" subtitle="Daily availability, last 30 days, target 99.9%, sample data" headingLevel={2}>
              <div className="pilot-uptime">
                {AVAILABILITY.map((a) => (
                  <UptimeBar key={a.label} label={a.label} periods={a.periods} uptime={a.uptime} rangeText="last 30 days" target={99.9} />
                ))}
                <UptimeLegend />
              </div>
            </Widget>

            <Widget title="Host alert settings" subtitle="Applies to the host table below, sample data" headingLevel={2}>
              <div className="pilot-settings">
                <Slider label="CPU warning threshold" min={50} max={90} step={5} value={threshold} onChange={setThreshold} formatValue={(v) => `${v}%`} helperText="Hosts at or above this CPU use show as Warning. Critical stays at 90%." />
                <TextArea label="Maintenance note" value={note} onChange={setNote} maxCount={200} helperText="Added to the alert of each host you put in maintenance." rows={3} />
              </div>
            </Widget>

            <DataTableAdvanced
              title="Hosts"
              description="Hosts that run the services above, sample data."
              headers={HOST_HEADERS}
              rows={hosts}
              itemName="hosts"
              size="sm"
              searchLabel="Search hosts"
              columnSettings
              pageSizes={[10, 25]}
              initialSort={{ key: 'cpu', direction: 'descending' }}
              batchActions={[
                {
                  label: 'Start maintenance',
                  onClick: (ids) =>
                    toast.show({
                      kind: 'success',
                      title: `Maintenance started on ${ids.length} ${ids.length === 1 ? 'host' : 'hosts'}`,
                      body: note ? `Note: ${note}` : 'Alerts from these hosts are paused for 1 hour.',
                      caption: 'Sample action, nothing was changed',
                    }),
                },
              ]}
              renderExpanded={(h) => (
                <PropertyList
                  items={[
                    { label: 'Service', value: h.service },
                    { label: 'Kernel', value: h.kernel, code: true },
                    { label: 'Memory', value: `${h.memory}% used` },
                  ]}
                />
              )}
            />

            <NetworkTopology
              title="The link to host-sample-03 is almost full"
              summary="Eight devices from the ISP uplink to the hosts. The link from the core switch to host-sample-03, which runs payments-sample, is 93% used. The access point link is 74% used."
              nodes={DEVICES}
              edges={LINKS}
              headingLevel={2}
            />
          </div>
        </Content>
      </div>
    </>
  );
}
