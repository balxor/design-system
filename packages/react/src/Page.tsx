import { CircleX, Lock, SearchX, Wrench } from '@balxor/icons';
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { cx, useDtId } from './util';

// CMP-052 Page header, CMP-053 Anchor navigation, CMP-054 Empty state and error page.

export interface PageHeaderField {
  label: string;
  value: ReactNode;
}

export interface PageHeaderProps {
  title: string;
  /** A breadcrumb (CMP-012), shown above the title. */
  breadcrumb?: ReactNode;
  /** A status indicator or tag next to the title. */
  status?: ReactNode;
  /** One or two sentences about the page. */
  description?: ReactNode;
  /** One to four facts about the object on the page. */
  fields?: PageHeaderField[];
  /** Buttons. At most one is primary; more than three go in a menu. */
  actions?: ReactNode;
  /** An anchor navigation or content switcher at the lower edge. */
  navigation?: ReactNode;
}

export function PageHeader({ title, breadcrumb, status, description, fields, actions, navigation }: PageHeaderProps) {
  return (
    <header className={cx('dt--page-header', navigation ? 'dt--page-header--navigation' : undefined)}>
      {breadcrumb}
      <div className="dt--page-header__bar">
        <div className="dt--page-header__text">
          <div className="dt--page-header__title-row">
            <h1 className="dt--page-header__title">{title}</h1>
            {status}
          </div>
          {description && <p className="dt--page-header__description">{description}</p>}
        </div>
        {actions && <div className="dt--page-header__actions">{actions}</div>}
      </div>
      {fields && fields.length > 0 && (
        <dl className="dt--page-header__fields">
          {fields.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {navigation && <div className="dt--page-header__navigation">{navigation}</div>}
    </header>
  );
}

export interface AnchorItem {
  /** The id of the section on the page. */
  id: string;
  label: string;
  /** Says what is wrong in the section, such as "2 errors". Shows an error icon. */
  error?: string;
  items?: AnchorItem[];
}

export interface AnchorNavProps {
  /** Names the navigation. */
  label?: string;
  items: AnchorItem[];
  orientation?: 'vertical' | 'horizontal';
  /** Shows the label above a vertical navigation. */
  hideLabel?: boolean;
}

/** A section counts as reached when its top is within this share of the window height. */
const READING_LINE = 0.25;

export function AnchorNav({ label = 'On this page', items, orientation = 'vertical', hideLabel = false }: AnchorNavProps) {
  const id = useDtId('anchor');
  const ids = items.flatMap((i) => [i.id, ...(i.items ?? []).map((s) => s.id)]);
  const key = ids.join('|');
  const [current, setCurrent] = useState(ids[0]);
  // After a click the chosen section stays current, also when the page is too short to bring it to the top.
  const chosen = useRef(false);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = key.split('|');
    let frame = 0;
    const update = () => {
      frame = 0;
      if (chosen.current) return;
      const found = sections.map((s) => ({ s, el: document.getElementById(s) })).filter((x) => x.el);
      if (!found.length) return;
      const line = window.innerHeight * READING_LINE;
      const reached = found.filter((x) => x.el!.getBoundingClientRect().top <= line);
      const root = document.documentElement;
      const atEnd = root.scrollTop > 0 && root.scrollTop + root.clientHeight >= root.scrollHeight - 1;
      setCurrent((atEnd ? found[found.length - 1] : (reached[reached.length - 1] ?? found[0])).s);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    // A scroll that the user starts ends the hold that a click on a link put on its section.
    const release = () => {
      chosen.current = false;
    };
    update();
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll);
    for (const type of ['wheel', 'touchmove', 'keydown', 'pointerdown']) window.addEventListener(type, release, { capture: true, passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
      for (const type of ['wheel', 'touchmove', 'keydown', 'pointerdown']) window.removeEventListener(type, release, { capture: true });
    };
  }, [key]);

  // Keeps the current link in view when a horizontal navigation is wider than the page.
  useEffect(() => {
    const ul = list.current;
    const link = ul?.querySelector<HTMLElement>('[aria-current]');
    if (orientation !== 'horizontal' || !ul || !link) return;
    if (link.offsetLeft < ul.scrollLeft) ul.scrollLeft = link.offsetLeft;
    else if (link.offsetLeft + link.offsetWidth > ul.scrollLeft + ul.clientWidth) ul.scrollLeft = link.offsetLeft + link.offsetWidth - ul.clientWidth;
  }, [current, orientation]);

  const link = (item: AnchorItem) => (
    <a
      href={`#${item.id}`}
      className="dt--anchor-nav__link"
      aria-current={item.id === current ? 'location' : undefined}
      onClick={() => {
        chosen.current = true;
        setCurrent(item.id);
      }}
    >
      {item.label}
      {item.error && (
        <span className="dt--anchor-nav__error">
          <CircleX size={16} aria-hidden />
          <span className="dt--visually-hidden">, {item.error}</span>
        </span>
      )}
    </a>
  );
  return (
    <nav className={cx('dt--anchor-nav', `dt--anchor-nav--${orientation}`)} aria-labelledby={`${id}-label`}>
      <p id={`${id}-label`} className={hideLabel || orientation === 'horizontal' ? 'dt--visually-hidden' : 'dt--anchor-nav__label'}>
        {label}
      </p>
      <ul ref={list}>
        {items.map((item) => (
          <li key={item.id}>
            {link(item)}
            {orientation === 'vertical' && item.items && item.items.length > 0 && (
              <ul className="dt--anchor-nav__sub">
                {item.items.map((s) => (
                  <li key={s.id}>{link(s)}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

type Icon = ComponentType<{ size?: number; 'aria-hidden'?: boolean }>;

export interface EmptyStateProps {
  /** Says why the area is empty, such as "No alerts match the filters". */
  title: string;
  headingLevel?: 2 | 3 | 4;
  /** What the user can do, in one or two sentences. */
  children?: ReactNode;
  /** One icon that shows what the area will contain. */
  icon?: Icon;
  /** `sm` stands in a widget, panel or table; `md` fills a section or page. */
  size?: 'sm' | 'md';
  /** One button or link that fills the area, and at most one more. */
  actions?: ReactNode;
}

export function EmptyState({ title, headingLevel = 3, children, icon: Icon, size = 'md', actions }: EmptyStateProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';
  return (
    <div className={cx('dt--empty-state', `dt--empty-state--${size}`)}>
      {Icon && (
        <span className="dt--empty-state__icon">
          <Icon size={32} aria-hidden />
        </span>
      )}
      <Heading className="dt--empty-state__title">{title}</Heading>
      {children && <div className="dt--empty-state__text">{children}</div>}
      {actions && <div className="dt--empty-state__actions">{actions}</div>}
    </div>
  );
}

export type ErrorPageKind = 'not-found' | 'no-access' | 'failed' | 'maintenance';

const ERROR_PAGE: Record<ErrorPageKind, { icon: Icon; title: string; text: string }> = {
  'not-found': { icon: SearchX, title: 'Page not found', text: 'The address may be wrong, or the page was moved or deleted.' },
  'no-access': { icon: Lock, title: 'You do not have access to this page', text: 'Ask your administrator for access, or sign in with another account.' },
  failed: { icon: CircleX, title: 'The page could not be loaded', text: 'The server did not respond as expected. Try again in a few minutes.' },
  maintenance: { icon: Wrench, title: 'The product is under maintenance', text: 'Your data is not affected. Try again later.' },
};

export interface ErrorPageProps {
  kind: ErrorPageKind;
  /** Replaces the standard title. */
  title?: string;
  /** Replaces the standard text. */
  children?: ReactNode;
  /** Reference that support needs to find the event in the logs, such as a request number. */
  reference?: string;
  /** A way back, such as a link to the home page, or "Try again". */
  actions: ReactNode;
}

export function ErrorPage({ kind, title, children, reference, actions }: ErrorPageProps) {
  const { icon: Icon, title: standardTitle, text } = ERROR_PAGE[kind];
  return (
    <div className="dt--error-page">
      <span className="dt--empty-state__icon">
        <Icon size={32} aria-hidden />
      </span>
      <h1 className="dt--error-page__title">{title ?? standardTitle}</h1>
      <div className="dt--error-page__text">{children ?? text}</div>
      <div className="dt--empty-state__actions">{actions}</div>
      {reference && (
        <p className="dt--error-page__reference">
          Reference for support: <code>{reference}</code>
        </p>
      )}
    </div>
  );
}
