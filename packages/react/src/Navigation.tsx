import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from '@balxor/icons';
import { OverflowMenu } from './Overlay';
import { cx, useDtId, type ControlSize } from './util';

// CMP-010 Tabs

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
  content: ReactNode;
}

export interface TabsProps {
  /** Names the tab list, such as "Alert details". */
  label: string;
  tabs: TabItem[];
  variant?: 'line' | 'contained';
  selectedId?: string;
  defaultSelectedId?: string;
  onChange?: (id: string) => void;
  /** Automatic selects a tab when it gets focus. Manual waits for Enter or Space, for panels that load slowly. */
  activation?: 'automatic' | 'manual';
}

export function Tabs({ label, tabs, variant = 'line', selectedId, defaultSelectedId, onChange, activation = 'automatic' }: TabsProps) {
  const id = useDtId('tabs');
  const firstEnabled = tabs.find((t) => !t.disabled)?.id ?? '';
  const [inner, setInner] = useState(defaultSelectedId ?? firstEnabled);
  const current = selectedId ?? inner;
  const list = useRef<HTMLDivElement>(null);
  const select = (tid: string) => {
    if (selectedId === undefined) setInner(tid);
    onChange?.(tid);
  };
  const enabled = tabs.filter((t) => !t.disabled);
  const onKey = (e: KeyboardEvent) => {
    const at = enabled.findIndex((t) => t.id === (document.activeElement as HTMLElement)?.dataset.tab);
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: enabled.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const target = enabled[(next + enabled.length) % enabled.length];
    list.current?.querySelector<HTMLElement>(`[data-tab="${target.id}"]`)?.focus();
    if (activation === 'automatic') select(target.id);
  };
  return (
    <div className={cx('dt--tabs', `dt--tabs--${variant}`)}>
      <div ref={list} role="tablist" aria-label={label} className="dt--tabs__list" onKeyDown={onKey}>
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`${id}-${t.id}`}
            data-tab={t.id}
            className="dt--tabs__tab"
            aria-selected={t.id === current}
            aria-controls={`${id}-${t.id}-panel`}
            tabIndex={t.id === current ? 0 : -1}
            disabled={t.disabled}
            onClick={() => select(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`${id}-${t.id}-panel`} aria-labelledby={`${id}-${t.id}`} className="dt--tabs__panel" tabIndex={0} hidden={t.id !== current}>
          {t.id === current && t.content}
        </div>
      ))}
    </div>
  );
}

// CMP-012 Breadcrumb

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface BreadcrumbProps {
  /** Parent pages, from the top level down. */
  items: BreadcrumbItem[];
  /** The current page. Shown as text, not a link. Leave out when the page title follows directly. */
  current?: string;
  /** Above this number of levels, the middle ones collapse into a menu. */
  maxVisible?: number;
}

export function Breadcrumb({ items, current, maxVisible = 4 }: BreadcrumbProps) {
  const total = items.length + (current ? 1 : 0);
  // The first level, the menu, the last levels and the current page together make maxVisible.
  const keepTail = Math.max(1, maxVisible - 2 - (current ? 1 : 0));
  const hidden = total > maxVisible ? items.slice(1, Math.max(1, items.length - keepTail)) : [];
  const shown = hidden.length ? [items[0], ...items.slice(1 + hidden.length)] : items;
  return (
    <nav aria-label="Breadcrumb" className="dt--breadcrumb">
      <ol>
        {shown.map((item, i) => (
          <li key={item.href} className="dt--breadcrumb__item">
            <a className="dt--link" href={item.href}>
              {item.label}
            </a>
            {i === 0 && hidden.length > 0 && (
              <span className="dt--breadcrumb__overflow">
                <span className="dt--breadcrumb__separator" aria-hidden>
                  /
                </span>
                <OverflowMenu label={`Show ${hidden.length} more levels`} size="sm" align="start" items={hidden.map((h) => ({ label: h.label, href: h.href }))} />
              </span>
            )}
          </li>
        ))}
        {current && (
          <li className="dt--breadcrumb__item">
            <span aria-current="page">{current}</span>
          </li>
        )}
      </ol>
    </nav>
  );
}

// CMP-013 Pagination

export interface PaginationProps {
  totalItems: number;
  page: number;
  pageSize: number;
  onChange: (page: number, pageSize: number) => void;
  /** Leave out to hide the items per page select, when the page size is fixed. */
  pageSizes?: number[];
  size?: ControlSize;
  /** The plural noun of the items, such as "alerts". */
  itemName?: string;
}

export function Pagination({ totalItems, page, pageSize, onChange, pageSizes, size = 'md', itemName = 'items' }: PaginationProps) {
  const id = useDtId('pagination');
  const pages = Math.max(1, Math.ceil(totalItems / pageSize));
  const first = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, totalItems);
  const [status, setStatus] = useState('');
  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) setStatus(`Page ${page} of ${pages}, ${itemName} ${first} to ${last}`);
    mounted.current = true;
  }, [page, pageSize]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <nav aria-label="Pagination" className={cx('dt--pagination', `dt--size-${size}`)}>
      {pageSizes && (
        <div className="dt--pagination__left">
          <label htmlFor={`${id}-size`} className="dt--pagination__text">
            Items per page
          </label>
          <select id={`${id}-size`} className="dt--pagination__select" value={pageSize} onChange={(e) => onChange(1, Number(e.target.value))}>
            {pageSizes.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      )}
      <span className="dt--pagination__text dt--pagination__range">
        {first} to {last} of {totalItems} {itemName}
      </span>
      <div className="dt--pagination__right">
        <label htmlFor={`${id}-page`} className="dt--visually-hidden">
          Page
        </label>
        <select id={`${id}-page`} className="dt--pagination__select" value={page} onChange={(e) => onChange(Number(e.target.value), pageSize)}>
          {Array.from({ length: pages }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
        <span className="dt--pagination__text">of {pages} pages</span>
        <button type="button" className="dt--pagination__button" aria-label="Previous page" disabled={page <= 1} onClick={() => onChange(page - 1, pageSize)}>
          <ChevronLeft size={16} aria-hidden />
        </button>
        <button type="button" className="dt--pagination__button" aria-label="Next page" disabled={page >= pages} onClick={() => onChange(page + 1, pageSize)}>
          <ChevronRight size={16} aria-hidden />
        </button>
      </div>
      <span className="dt--visually-hidden" role="status">
        {status}
      </span>
    </nav>
  );
}
