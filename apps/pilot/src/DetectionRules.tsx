import { useEffect, useState } from 'react';
import { Bell, Copy, EyeOff, Download, ListChecks, Plus, ShieldAlert } from '@balxor/icons';
import {
  preview_Breadcrumb as Breadcrumb,
  preview_Button as Button,
  preview_Content as Content,
  preview_DataTable as DataTable,
  preview_Header as Header,
  preview_PageHeader as PageHeader,
  preview_Select as Select,
  preview_SideNav as SideNav,
  preview_StatusIndicator as StatusIndicator,
  preview_Tabs as Tabs,
  type DataTableHeader,
} from '@balxor/react';
import { preview_AvatarGroup as AvatarGroup, preview_ConditionBuilder as ConditionBuilder, preview_countIncomplete as countIncomplete, preview_DateTimePicker as DateTimePicker, preview_DocumentViewer as DocumentViewer, preview_GeoMap as GeoMap, preview_GuidedTip as GuidedTip, preview_Person as Person, preview_SankeyChart as SankeyChart, preview_SetupChecklist as SetupChecklist, preview_Toolbar as Toolbar } from '@balxor/react';
import { CONDITIONS, FIELDS, FILES, FLOWS, RULES, SOURCES, ZONES, type Rule } from './rules-data';

// Pilot: Detection rules, with the components CMP-058 to CMP-067 (GOV-004 DEC-072). All data is sample data.

type Theme = 'white' | 'g10' | 'g90' | 'g100';
const STATE = { active: { kind: 'success', label: 'Active' }, muted: { kind: 'neutral', label: 'Muted' }, draft: { kind: 'neutral', label: 'Draft' } } as const;
const HEADERS: DataTableHeader<Rule>[] = [
  { key: 'name', header: 'Rule', sortable: true },
  { key: 'state', header: 'Status', sortable: true, render: (r) => <StatusIndicator kind={STATE[r.state].kind}>{STATE[r.state].label}</StatusIndicator> },
  { key: 'owner', header: 'Owner', render: (r) => <Person name={r.owner} /> },
  { key: 'alerts', header: 'Open alerts', align: 'end', sortable: true },
];

export function DetectionRules() {
  const [theme, setTheme] = useState<Theme>('g100');
  const [tab, setTab] = useState('all');
  const [conditions, setConditions] = useState(CONDITIONS);
  const [checked, setChecked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [until, setUntil] = useState('');
  const [checklist, setChecklist] = useState(true);
  const [tips, setTips] = useState(false);
  useEffect(() => {
    document.documentElement.setAttribute('data-dt-theme', theme);
  }, [theme]);
  const missing = countIncomplete(conditions) + (conditions.conditions.length ? 0 : 1);
  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ block: 'start' });
  const list = (filter: (r: Rule) => boolean) => <DataTable title="Rule list" headers={HEADERS} rows={RULES.filter(filter)} size="lg" />;
  const count = (filter: (r: Rule) => boolean) => RULES.filter(filter).length;

  return (
    <>
      <div className="pilot-review" role="region" aria-label="Review control, not part of the product">
        <span className="pilot-review__label">Review control, not part of the product</span>
        <Select label="Theme" inline size="sm" value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
          <option value="white">White</option>
          <option value="g10">Gray 10</option>
          <option value="g90">Gray 90</option>
          <option value="g100">Gray 100</option>
        </Select>
      </div>
      <Header productName="DTrust Security" href="?page=rules" />
      <div className="dt--shell">
        <SideNav
          label="Security"
          items={[
            { label: 'Security overview', href: '?page=security', icon: ShieldAlert, count: 33, countLabel: 'open alerts' },
            { label: 'Detection rules', href: '?page=rules', icon: Bell, current: true },
            { label: 'Maintenance schedule', href: '?page=maintenance', icon: ListChecks },
          ]}
        />
        <Content width="fluid">
          <div className="pilot-page">
            <PageHeader
              title="Detection rules"
              breadcrumb={<Breadcrumb items={[{ label: 'Security', href: '?page=security' }]} />}
              description="Rules create alerts from the events of the network and the servers."
              fields={[
                { label: 'On duty', value: <AvatarGroup label="On duty" people={[...new Set(RULES.flatMap((r) => r.owner ?? []))].map((name) => ({ name }))} /> },
                { label: 'Time zone', value: 'WIB (UTC+7)' },
              ]}
              actions={
                <>
                  <Button kind="ghost" onClick={() => setTips(true)}>
                    Show tips
                  </Button>
                  {!checklist && (
                    <Button kind="ghost" onClick={() => setChecklist(true)}>
                      Show setup steps
                    </Button>
                  )}
                </>
              }
            />
            {checklist && (
              <SetupChecklist
                title="Set up threat detection"
                description="Alerts arrive when the first rule is active and someone is notified."
                onDismiss={() => setChecklist(false)}
                completeText="Threat detection is ready. Hide this list when you no longer need it."
                steps={[
                  { id: 'source', title: 'Connect a log source', done: true, description: 'The firewall and the server agents send their logs.' },
                  { id: 'rule', title: 'Complete a detection rule', done: saved, duration: 'About 5 minutes', description: 'Choose the conditions that create an alert, then save the rule.', action: <Button size="sm" onClick={() => goTo('editor')}>Go to the conditions</Button> },
                  { id: 'mute', title: 'Plan a quiet period', done: until !== '', duration: 'About 1 minute', description: 'Mute the rule while planned work is under way.', action: <Button size="sm" onClick={() => goTo('mute')}>Go to the quiet period</Button> },
                ]}
              />
            )}
            <section className="pilot-section" aria-labelledby="rules-title">
              <h2 id="rules-title" className="pilot-summary__title">
                Rules
              </h2>
              <div id="rules-toolbar">
                <Toolbar
                  label="Actions for the rules"
                  items={[
                    { id: 'new', label: 'New rule', icon: Plus, onSelect: () => goTo('editor') },
                    { id: 'copy', label: 'Duplicate', icon: Copy, onSelect: () => goTo('editor') },
                    { id: 'export', label: 'Export', icon: Download, onSelect: () => {}, divider: true },
                    { id: 'muted', label: 'Muted rules only', icon: EyeOff, pressed: tab === 'muted', onSelect: () => setTab(tab === 'muted' ? 'all' : 'muted') },
                  ]}
                />
              </div>
              <Tabs
                label="Rules by status"
                selectedId={tab}
                onChange={setTab}
                tabs={[
                  { id: 'all', label: 'All', count: count(() => true), countLabel: 'rules', content: list(() => true) },
                  { id: 'active', label: 'Active', count: count((r) => r.state === 'active'), countLabel: 'rules', content: list((r) => r.state === 'active') },
                  { id: 'draft', label: 'Draft', count: count((r) => r.state === 'draft'), countLabel: 'rules', content: list((r) => r.state === 'draft') },
                  { id: 'muted', label: 'Muted', count: count((r) => r.state === 'muted'), countLabel: 'rules', content: list((r) => r.state === 'muted') },
                ]}
              />
            </section>
            <section id="editor" className="pilot-section pilot-editor" aria-labelledby="editor-title">
              <h2 id="editor-title" className="pilot-summary__title">
                High CPU usage on a database server
              </h2>
              <ConditionBuilder label="Create an alert when" fields={FIELDS} value={conditions} onChange={(v) => { setConditions(v); setSaved(false); }} showErrors={checked} />
              <div id="mute">
                <DateTimePicker label="Mute until" value={until} onChange={setUntil} min="2026-12-20T14:00" today="2026-12-20" helperText="Leave empty to receive alerts now. Times are in WIB (UTC+7)." />
              </div>
              <div className="pilot-toolbar">
                <Button onClick={() => { setChecked(true); setSaved(missing === 0); }}>Save rule</Button>
                <span role="status">{saved ? 'Rule saved (sample)' : checked && missing ? (conditions.conditions.length ? `Complete ${missing} ${missing === 1 ? 'condition' : 'conditions'} to save the rule` : 'Add a condition to save the rule') : ''}</span>
              </div>
            </section>
            <section className="pilot-section" aria-labelledby="traffic-title">
              <h2 id="traffic-title" className="pilot-summary__title">
                Traffic behind the alerts
              </h2>
              <GeoMap title="Blocked connections by country, last 24 hours" summary="The United States is the source of most blocked connections, followed by India and Brazil." valueTitle="Blocked connections" locations={SOURCES} />
              <SankeyChart title="Traffic between network zones, last 24 hours" summary="Most traffic goes from the office through the firewall to the data center. The firewall blocked 35 GB." valueTitle="Traffic (GB)" nodes={ZONES} flows={FLOWS} />
            </section>
            <section id="files" className="pilot-section" aria-labelledby="files-title">
              <h2 id="files-title" className="pilot-summary__title">
                Response documents
              </h2>
              <DocumentViewer label="Files of the rule" files={FILES} />
            </section>
          </div>
        </Content>
      </div>
      <GuidedTip
        open={tips}
        onClose={() => setTips(false)}
        steps={[
          { target: 'rules-toolbar', title: 'Work with the rules', text: 'Create, copy or export rules here. On a small screen, the other actions are in the menu.' },
          { target: 'mute', title: 'Stop alerts during planned work', text: 'Choose when the quiet period ends. Alerts start again at that time.' },
          { target: 'files', title: 'Keep the response steps with the rule', text: 'The analyst on duty reads them here when an alert arrives.' },
        ]}
      />
    </>
  );
}
