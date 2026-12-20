import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '@balxor/styles';
import './pilot.css';
import { preview_Link as Link } from '@balxor/react';
import { preview_ErrorPage as ErrorPage } from '@balxor/react';
import { ContractsOverview } from './ContractsOverview';
import { DetectionRules } from './DetectionRules';
import { MaintenanceSchedule } from './MaintenanceSchedule';
import { SecurityOverview } from './SecurityOverview';
import { ServiceHealth } from './ServiceHealth';

// Five pilot pages, chosen with `?page=`. The Security overview is the default. Any other name opens the error page.
const PAGES = { security: SecurityOverview, contracts: ContractsOverview, services: ServiceHealth, maintenance: MaintenanceSchedule, rules: DetectionRules };

function NotFound() {
  useEffect(() => document.documentElement.setAttribute('data-dt-theme', 'g100'), []);
  return (
    <main>
      <ErrorPage kind="not-found" actions={<Link href="?page=security">Go to the Security overview</Link>} />
    </main>
  );
}

const name = new URLSearchParams(location.search).get('page') ?? 'security';
const Page = Object.hasOwn(PAGES, name) ? PAGES[name as keyof typeof PAGES] : NotFound;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
