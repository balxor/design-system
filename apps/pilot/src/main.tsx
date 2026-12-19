import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@balxor/styles';
import './pilot.css';
import { ContractsOverview } from './ContractsOverview';
import { SecurityOverview } from './SecurityOverview';
import { ServiceHealth } from './ServiceHealth';

// Three pilot pages. The Security overview is the default; `?page=contracts` opens the Contracts overview and `?page=services` the Service health page.
const page = new URLSearchParams(location.search).get('page');

createRoot(document.getElementById('root')!).render(<StrictMode>{page === 'contracts' ? <ContractsOverview /> : page === 'services' ? <ServiceHealth /> : <SecurityOverview />}</StrictMode>);
