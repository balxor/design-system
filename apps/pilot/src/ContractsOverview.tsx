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
  preview_SideNav as SideNav,
  preview_StatusIndicator as StatusIndicator,
  preview_Tile as Tile,
  preview_useCommandPaletteShortcut as useCommandPaletteShortcut,
  type Command,
  type DataTableHeader,
  type StatusKind,
} from '@dtrust/react';
import { Plus, Download } from '@dtrust/icons';

// Pilot page: Contracts overview, PAT-001 Overview / Dashboard landing, control size md.
// All data is sample data.

export type PageState = 'default' | 'loading' | 'empty' | 'error';
type Theme = 'white' | 'g10' | 'g90' | 'g100';
type AgentLevel = 'suggest' | 'ask' | 'act';

interface Contract {
  id: string;
  name: string;
  counterparty: string;
  due: string;
  dueLabel: string;
  status: string;
  statusKind: StatusKind;
}

const CONTRACTS: Contract[] = [
  { id: 'a', name: 'Supply agreement (sample A)', counterparty: 'Sample vendor 1', due: '2026-12-18', dueLabel: '18 Dec 2026', status: 'Review overdue', statusKind: 'error' },
  { id: 'b', name: 'Service level agreement (sample B)', counterparty: 'Sample client 2', due: '2026-12-20', dueLabel: '20 Dec 2026', status: 'Awaiting signature', statusKind: 'warning' },
  { id: 'c', name: 'Non-disclosure agreement (sample C)', counterparty: 'Sample partner 3', due: '2026-12-23', dueLabel: '23 Dec 2026', status: 'Awaiting signature', statusKind: 'warning' },
  { id: 'd', name: 'Lease agreement (sample D)', counterparty: 'Sample landlord 4', due: '2027-01-05', dueLabel: '5 Jan 2027', status: 'Expiring soon', statusKind: 'info' },
  { id: 'e', name: 'Maintenance contract (sample E)', counterparty: 'Sample vendor 5', due: '2027-01-12', dueLabel: '12 Jan 2027', status: 'Draft', statusKind: 'neutral' },
];

const HEADERS: DataTableHeader<Contract>[] = [
  { key: 'name', header: 'Contract', sortable: true },
  { key: 'counterparty', header: 'Counterparty', sortable: true },
  { key: 'due', header: 'Due', sortable: true, render: (r) => r.dueLabel },
  { key: 'status', header: 'Status', sortable: true, render: (r) => <StatusIndicator kind={r.statusKind}>{r.status}</StatusIndicator> },
];

const FIGURES = [
  { label: 'Awaiting signature', value: 2 },
  { label: 'Expiring within 30 days', value: 1 },
  { label: 'Review overdue', value: 1 },
  { label: 'Signed this month', value: 7 },
];

const THEMES: Array<{ value: Theme; label: string }> = [
  { value: 'white', label: 'White' },
  { value: 'g10', label: 'Gray 10' },
  { value: 'g90', label: 'Gray 90' },
  { value: 'g100', label: 'Gray 100' },
];

const initialState = (): PageState => {
  const s = new URLSearchParams(globalThis.location?.search ?? '').get('state');
  return s === 'loading' || s === 'empty' || s === 'error' ? s : 'default';
};

export function ContractsOverview({ initial }: { initial?: PageState }) {
  const [state, setState] = useState<PageState>(initial ?? initialState);
  const [theme, setTheme] = useState<Theme>('white');
  const [onboarding, setOnboarding] = useState(true);
  const [created, setCreated] = useState(false);
  const [query, setQuery] = useState('');
  const [view, setView] = useState('legal');
  const [agent, setAgent] = useState<AgentLevel>('ask');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-dt-theme', theme);
  }, [theme]);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  useCommandPaletteShortcut(openPalette);

  const loading = state === 'loading';
  const error = state === 'error';
  const rows = useMemo(() => {
    if (state !== 'default') return [];
    const q = query.trim().toLowerCase();
    const inView = view === 'quarter' ? CONTRACTS.filter((c) => c.statusKind === 'info') : CONTRACTS;
    return q ? inView.filter((c) => `${c.name} ${c.counterparty}`.toLowerCase().includes(q)) : inView;
  }, [state, query, view]);

  const tryAgain = () => {
    setRetrying(true);
    setState('loading');
    setTimeout(() => {
      setRetrying(false);
      setState('default');
    }, 1500);
  };
  const create = () => setCreated(true);

  const commands: Command[] = [
    { id: 'create', label: 'Create supply agreement', group: 'Actions', shortcut: 'Ctrl Shift N', run: create },
    { id: 'export', label: 'Export contract list', group: 'Actions', run: () => undefined },
    ...CONTRACTS.map((c) => ({ id: `record-${c.id}`, label: c.name, group: 'Records' as const, detail: 'Contract', run: () => setQuery(c.name) })),
    { id: 'reports', label: 'Supplier reports', group: 'Pages', detail: 'Reports', run: () => undefined },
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
        <Button kind="ghost" size="sm" onClick={() => setOnboarding(true)} disabled={onboarding}>
          Show onboarding again
        </Button>
        <Link href="?page=security">Open the Security overview pilot</Link>
      </div>

      <Header productName="DTrust Contracts">
        <Button kind="ghost" size="md" className="pilot-palette-button" onClick={openPalette} aria-keyshortcuts="Control+K Meta+K">
          Search or run a command
        </Button>
      </Header>

      <div className="dt--shell">
        <SideNav
          label="Contracts"
          items={[
            { label: 'Overview', href: '#overview', current: true },
            { label: 'Contracts', href: '#contracts' },
            { label: 'Reports', href: '#reports' },
          ]}
        />
        <Content>
          <div className="pilot-page">
            <div className="pilot-page__header">
              <div>
                <h1 className="pilot-page__title">Contracts overview</h1>
                <p className="pilot-page__description">Contracts that need a signature, a review or a renewal decision this month.</p>
              </div>
              <div className="dt--btn-set">
                <Button kind="secondary" icon={Download} disabled={state !== 'default'}>
                  Export list
                </Button>
                <Button kind="primary" icon={Plus} onClick={create}>
                  Create contract
                </Button>
              </div>
            </div>

            <div className="pilot-page__notifications">
              {created && (
                <InlineNotification kind="success" title="Draft contract created." onClose={() => setCreated(false)}>
                  This is sample data; no contract was stored.
                </InlineNotification>
              )}
              {error && (
                <InlineNotification kind="error" title="Contracts could not be loaded." actionLabel="Try again" onAction={tryAgain}>
                  The contract service did not respond within 30 seconds. Try again, or check the service status page.
                </InlineNotification>
              )}
              {onboarding && !error && (
                <InlineNotification kind="info" title="New: change summaries." actionLabel="Set up summaries" onAction={() => setOnboarding(false)} onClose={() => setOnboarding(false)}>
                  Open a contract and get a summary of what changed since the last signed version. Setup takes 2 steps, about 1 minute.
                </InlineNotification>
              )}
            </div>

            <section aria-labelledby="summary-heading" aria-busy={loading || undefined}>
              <h2 id="summary-heading" className="dt--visually-hidden">
                Summary
              </h2>
              <div className="pilot-figures">
                {FIGURES.map((f) => (
                  <Tile key={f.label}>
                    <KeyFigure label={f.label} loading={loading} value={state === 'default' ? f.value : state === 'empty' ? 0 : undefined} />
                  </Tile>
                ))}
              </div>
            </section>

            <div className="pilot-main">
              <DataTable
                title="Contracts needing attention"
                description="Sorted by due date."
                headers={HEADERS}
                rows={rows}
                loading={loading}
                initialSort={{ key: 'due', direction: 'ascending' }}
                toolbar={
                  <>
                    <Search label="Search contracts" placeholder="Search by contract or counterparty" value={query} onChange={setQuery} disabled={state !== 'default'} />
                    <Select label="View" inline value={view} onChange={(e) => setView(e.target.value)} disabled={state !== 'default'}>
                      <option value="legal">Legal team (role default)</option>
                      <option value="mine">My contracts</option>
                      <option value="quarter">Expiring this quarter</option>
                    </Select>
                  </>
                }
                emptyState={
                  error ? (
                    <p className="pilot-empty__text">The list is unavailable until the contracts load. Use Try again above.</p>
                  ) : query ? (
                    <div className="pilot-empty">
                      <h3 className="pilot-empty__title">No contracts match "{query}"</h3>
                      <p className="pilot-empty__text">Check the spelling, or search by counterparty.</p>
                    </div>
                  ) : (
                    <div className="pilot-empty">
                      <h3 className="pilot-empty__title">No contracts need attention</h3>
                      <p className="pilot-empty__text">
                        Contracts appear here when a signature is pending, a review is overdue or the end date is within 30 days. Change the view or create a contract.
                      </p>
                      <Button kind="tertiary" onClick={create}>
                        Create contract
                      </Button>
                    </div>
                  )
                }
              />

              <WeeklySummary state={state} retrying={retrying} agent={agent} onAgentChange={setAgent} />
            </div>
          </div>
        </Content>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} commands={commands} recent={commands.slice(0, 3)} />
    </>
  );
}

function WeeklySummary({ state, retrying, agent, onAgentChange }: { state: PageState; retrying: boolean; agent: AgentLevel; onAgentChange: (v: AgentLevel) => void }) {
  return (
    <section className="dt--tile dt--ai-surface pilot-summary" aria-labelledby="weekly-summary" aria-busy={state === 'loading' || undefined}>
      <div className="pilot-summary__header">
        <h2 id="weekly-summary" className="pilot-summary__title">
          Weekly summary
        </h2>
        <AILabel>
          <p className="pilot-p">An AI model read the contracts in this list and wrote the summary. It links each claim to a source.</p>
          <p className="pilot-p">AI-generated content can be wrong. Check it before you use it.</p>
        </AILabel>
      </div>

      {state === 'loading' && (
        <ProgressBar label={retrying ? 'Loading contracts' : 'Reading 5 contracts'} value={2} max={3} helperText="Step 2 of 3. About 10 seconds left. You can keep working on this page." />
      )}
      {state === 'error' && <p className="pilot-p">The summary is unavailable because the contracts did not load. Try again, or continue without the summary.</p>}
      {state === 'empty' && <p className="pilot-p">No contracts need attention, so there is nothing to summarize this week.</p>}
      {state === 'default' && (
        <>
          <p className="pilot-p">
            Two contracts need action before 20 December. The supply agreement (sample A) has an overdue legal review [1]. The service level agreement (sample B) is waiting for the
            counterparty's signature [2].
          </p>
          <p className="pilot-helper">The summary does not cover contracts stored outside DTrust Contracts.</p>
          <StatusIndicator kind="success">Well supported: 2 of 2 claims linked to sources</StatusIndicator>
          <h3 className="pilot-subtitle">Sources</h3>
          <ol className="pilot-list">
            <li>Supply agreement (sample A), review log</li>
            <li>Service level agreement (sample B), signature record</li>
          </ol>
          <h3 className="pilot-subtitle">Planned steps</h3>
          <ol className="pilot-list">
            <li>Read the review log of sample A (reads only)</li>
            <li>Draft a reminder to Sample vendor 1 (asks before sending)</li>
          </ol>
          <div className="pilot-summary__agent">
            <span className="pilot-helper" aria-hidden="true">
              Agent level
            </span>
            <ContentSwitcher
              label="Agent level"
              size="sm"
              value={agent}
              onChange={onAgentChange}
              options={[
                { value: 'suggest', label: 'Suggest' },
                { value: 'ask', label: 'Ask before changes' },
                { value: 'act', label: 'Act and report' },
              ]}
            />
          </div>
          <div className="dt--btn-set">
            <Button kind="tertiary" size="sm">
              Start
            </Button>
            <Button kind="ghost" size="sm">
              Edit steps
            </Button>
          </div>
          <p className="pilot-helper">AI-generated content can be wrong. Check it before you use it.</p>
        </>
      )}
    </section>
  );
}
