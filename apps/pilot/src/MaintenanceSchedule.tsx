import { useEffect, useState } from 'react';
import { CircleCheck } from '@balxor/icons';
import {
  preview_Breadcrumb as Breadcrumb,
  preview_Button as Button,
  preview_Content as Content,
  preview_ContentSwitcher as ContentSwitcher,
  preview_Header as Header,
  preview_PropertyList as PropertyList,
  preview_Select as Select,
  preview_SideNav as SideNav,
} from '@balxor/react';
import { preview_AnchorNav as AnchorNav, preview_BottomDrawer as BottomDrawer, preview_EmptyState as EmptyState, preview_EventTimeline as EventTimeline, preview_PageHeader as PageHeader, preview_Schedule as Schedule, type ScheduleTask } from '@balxor/react';
import { preview_EditInPlace as EditInPlace, preview_EventCalendar as EventCalendar, preview_SplitButton as SplitButton, preview_Treemap as Treemap } from '@balxor/react';
import { CATEGORIES, DOWNTIME, EVENTS, HISTORY, NOTES, TASKS, TODAY } from './maintenance-data';

// Pilot: Maintenance schedule, the Schedule template of PAT-001 (GOV-004 DEC-065, DEC-075). All data is sample data.

type Theme = 'white' | 'g10' | 'g90' | 'g100';
type Scale = 'day' | 'week' | 'month';
const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const STATUS = { 'on-track': 'On track', 'at-risk': 'At risk', late: 'Late', done: 'Done' } as const;

export function MaintenanceSchedule() {
  const [theme, setTheme] = useState<Theme>('g100');
  const [scale, setScale] = useState<Scale>('day');
  const [task, setTask] = useState<ScheduleTask | null>(null);
  const [notes, setNotes] = useState(NOTES);
  const [message, setMessage] = useState('');
  useEffect(() => {
    document.documentElement.setAttribute('data-dt-theme', theme);
  }, [theme]);
  const after = task?.dependsOn?.map((id) => TASKS.find((t) => t.id === id)?.name).join(', ');
  const inside = TASKS.filter((t) => t.parentId === task?.id);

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
      <Header productName="DTrust Operations" href="?page=maintenance" />
      <div className="dt--shell">
        <SideNav
          label="Operations"
          items={[
            { label: 'Maintenance schedule', href: '?page=maintenance', current: true },
            { label: 'Service health', href: '?page=services' },
            { label: 'Security overview', href: '?page=security' },
          ]}
        />
        <div className="pilot-work">
          <Content width="fluid">
            <div className="pilot-page">
              <PageHeader
                title="Maintenance schedule"
                breadcrumb={<Breadcrumb items={[{ label: 'Operations', href: '?page=services' }]} />}
                description="Planned work on the network and the log platform. Select a task to see its details."
                actions={
                  <SplitButton
                    label="New task"
                    onClick={() => setMessage('New task opened (sample)')}
                    items={[
                      { label: 'New from a template', onSelect: () => setMessage('Templates opened (sample)') },
                      { label: 'Import a plan', onSelect: () => setMessage('Import opened (sample)') },
                    ]}
                  />
                }
                fields={[
                  { label: 'Window', value: '22:00 to 23:00' },
                  { label: 'Owner', value: 'Network operations (sample)' },
                ]}
                navigation={
                  <AnchorNav
                    orientation="horizontal"
                    label="Sections of the maintenance schedule"
                    items={[
                      { id: 'plan', label: 'Plan' },
                      { id: 'calendar', label: 'Calendar' },
                      { id: 'downtime', label: 'Downtime' },
                      { id: 'history', label: 'History' },
                      { id: 'approvals', label: 'Approvals' },
                    ]}
                  />
                }
              />
              <p role="status" className="pilot-helper pilot-page__status">
                {message}
              </p>
              <section id="plan" className="pilot-section" aria-labelledby="plan-title">
                <div className="pilot-summary__header">
                  <h2 id="plan-title" className="pilot-summary__title">
                    Plan
                  </h2>
                  <ContentSwitcher
                    label="Scale"
                    size="sm"
                    value={scale}
                    onChange={(v) => setScale(v as Scale)}
                    options={[
                      { value: 'day', label: 'Days' },
                      { value: 'week', label: 'Weeks' },
                      { value: 'month', label: 'Months' },
                    ]}
                  />
                </div>
                <Schedule label="Maintenance schedule, December 2026" tasks={TASKS} scale={scale} today={TODAY} selectedId={task?.id} onSelect={setTask} />
              </section>
              <section id="calendar" className="pilot-section" aria-labelledby="calendar-title">
                <h2 id="calendar-title" className="pilot-summary__title">
                  Calendar
                </h2>
                <EventCalendar label="Change calendar (sample)" events={EVENTS} categories={CATEGORIES} today={TODAY} selectedId={task?.id} onSelect={(e) => setTask(TASKS.find((t) => t.id === e.id) ?? null)} />
              </section>
              <section id="downtime" className="pilot-section" aria-labelledby="downtime-title">
                <h2 id="downtime-title" className="pilot-summary__title">
                  Downtime
                </h2>
                <Treemap
                  title="The log platform has the most planned downtime (sample)"
                  summary="The log platform has 260 of 470 minutes of planned downtime in December. The collectors alone have 120 minutes."
                  valueTitle="Planned downtime (minutes)"
                  groupTitle="Platform"
                  itemTitle="Service"
                  groups={DOWNTIME}
                  height={280}
                />
              </section>
              <section id="history" className="pilot-section" aria-labelledby="history-title">
                <h2 id="history-title" className="pilot-summary__title">
                  History
                </h2>
                <EventTimeline label="History of the maintenance work" events={HISTORY} />
              </section>
              <section id="approvals" className="pilot-section" aria-labelledby="approvals-title">
                <h2 id="approvals-title" className="pilot-summary__title">
                  Approvals
                </h2>
                <EmptyState title="No changes wait for approval" icon={CircleCheck} size="sm">
                  A change to the plan appears here until a second person approves it.
                </EmptyState>
              </section>
            </div>
          </Content>
          <BottomDrawer
            open={task !== null}
            onClose={() => setTask(null)}
            title={task?.name ?? ''}
            summary={task?.status && STATUS[task.status]}
            size="sm"
            actions={
              task?.parentId ? (
                <Button kind="ghost" onClick={() => setTask(TASKS.find((t) => t.id === task.parentId) ?? null)}>
                  Open group
                </Button>
              ) : undefined
            }
          >
            <PropertyList
              items={[
                ...(task?.start ? [{ label: 'First day', value: longDate(task.start) }] : []),
                ...(task?.end ? [{ label: 'Last day', value: longDate(task.end) }] : []),
                ...(task?.progress !== undefined ? [{ label: 'Done', value: `${task.progress}%` }] : []),
                ...(after ? [{ label: 'Starts after', value: after }] : []),
                ...(inside.length ? [{ label: 'Tasks', value: inside.map((t) => t.name).join(', ') }] : []),
              ]}
            />
            {task && (
              <div className="pilot-drawer-note">
                <EditInPlace key={task.id} label="Note" showLabel multiline emptyText="Add a note" value={notes[task.id] ?? ''} onSave={(note) => setNotes({ ...notes, [task.id]: note })} />
              </div>
            )}
          </BottomDrawer>
        </div>
      </div>
    </>
  );
}
