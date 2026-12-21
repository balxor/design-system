import { useEffect, useRef, useState, type AnchorHTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronDown, Menu as MenuIcon, PanelLeftClose, PanelLeftOpen, type Icon } from '@balxor/icons';
import { CountBadge, countText } from './CountBadge';
import { cx, useDtId } from './util';

// CMP-014 UI shell: header and side navigation

export interface HeaderProps {
  productName: string;
  /** Global actions on the right, such as the command palette button. */
  children?: ReactNode;
  href?: string;
  /** The header is a theme zone (FND-003). Gray 100 by default, whatever the page theme. */
  theme?: 'white' | 'g10' | 'g90' | 'g100';
  /** Shows the DTrust brand mark before the product name. Turn it off when a client logo replaces it (FND-003). */
  brandMark?: boolean;
}

export function Header({ productName, children, href = '#', theme = 'g100', brandMark = true }: HeaderProps) {
  return (
    <header className="dt--header" data-dt-theme={theme}>
      <a className="dt--skip-link" href="#main-content">
        Skip to main content
      </a>
      <a className="dt--header__name" href={href}>
        {brandMark && (
          <span className="dt--header__mark" aria-hidden="true">
            <span className="dt--header__mark-square" />
            <span className="dt--header__mark-bar" />
          </span>
        )}
        {productName}
      </a>
      <div className="dt--header__actions">{children}</div>
    </header>
  );
}

export interface SideNavItem {
  label: string;
  href: string;
  current?: boolean;
  /** A count after the label, such as the number of open alerts (CMP-067). The rail hides it; the name of the link keeps it. */
  count?: number;
  /** What the count counts, read after it, such as "open alerts". */
  countLabel?: string;
  /** Shown before the label, and alone in the rail. */
  icon?: Icon;
}

/** Links of one area under a button that opens and closes them. */
export interface SideNavGroup {
  label: string;
  icon?: Icon;
  items: SideNavItem[];
  /** Opens the group at first. A group that contains the current page is always open at first. */
  defaultOpen?: boolean;
}

export interface SideNavProps {
  /** Accessible name of the navigation, such as "Security". */
  label: string;
  items: Array<SideNavItem | SideNavGroup>;
  /** Adds a button that collapses the navigation to a rail of icons. Every item and group then needs an icon. */
  collapsible?: boolean;
  /** Controls the rail from outside, for example to remember the choice of the user. */
  rail?: boolean;
  defaultRail?: boolean;
  onRailChange?: (rail: boolean) => void;
  /** Label of the button that opens the navigation on small screens. */
  menuLabel?: string;
}

const isGroup = (item: SideNavItem | SideNavGroup): item is SideNavGroup => 'items' in item;

/** True at the width where the side navigation becomes a menu. The same value is in the style sheet. */
function useSmallScreen() {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const query = window.matchMedia?.('(max-width: 42rem)');
    if (!query) return;
    const update = () => setSmall(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return small;
}

function SideNavLink({ item, onNavigate }: { item: SideNavItem; onNavigate: () => void }) {
  const ItemIcon = item.icon;
  return (
    <a
      href={item.href}
      className={cx('dt--side-nav__link', item.current && 'dt--side-nav__link--current')}
      aria-current={item.current ? 'page' : undefined}
      onClick={onNavigate}
    >
      {ItemIcon && <ItemIcon size={16} aria-hidden className="dt--side-nav__icon" />}
      <span className="dt--side-nav__text">{item.label}</span>
      {item.count !== undefined && (
        <>
          <CountBadge count={item.count} decorative />
          <span className="dt--visually-hidden">, {countText(item.count, item.countLabel)}</span>
        </>
      )}
    </a>
  );
}

export function SideNav({ label, items, collapsible = false, rail, defaultRail = false, onRailChange, menuLabel = 'Menu' }: SideNavProps) {
  const id = useDtId('side-nav');
  const small = useSmallScreen();
  const [innerRail, setInnerRail] = useState(defaultRail);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const menuButton = useRef<HTMLButtonElement>(null);
  const isRail = collapsible && !small && (rail ?? innerRail);
  const setRail = (next: boolean) => {
    if (rail === undefined) setInnerRail(next);
    onRailChange?.(next);
  };
  const groupOpen = (g: SideNavGroup) => openGroups[g.label] ?? (g.defaultOpen || g.items.some((i) => i.current));
  const closeMenu = () => setMenuOpen(false);

  // Esc closes the open navigation on a small screen and returns focus to its button.
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !menuOpen) return;
    e.stopPropagation();
    closeMenu();
    menuButton.current?.focus();
  };

  return (
    <nav className={cx('dt--side-nav', isRail && 'dt--side-nav--rail', menuOpen && 'dt--side-nav--open')} aria-label={label} onKeyDown={onKeyDown}>
      <button ref={menuButton} type="button" className="dt--side-nav__menu" aria-expanded={menuOpen} aria-controls={id} onClick={() => setMenuOpen(!menuOpen)}>
        <MenuIcon size={20} aria-hidden />
        {menuLabel}
      </button>
      <div id={id} className="dt--side-nav__panel">
        <ul>
          {items.map((item, i) => {
            if (!isGroup(item)) {
              return (
                <li key={item.href}>
                  <SideNavLink item={item} onNavigate={closeMenu} />
                </li>
              );
            }
            const GroupIcon = item.icon;
            const open = groupOpen(item) && !isRail;
            const hasCurrent = item.items.some((it) => it.current);
            return (
              <li key={item.label} className={cx('dt--side-nav__group', open && 'dt--side-nav__group--open')}>
                <button
                  type="button"
                  className={cx('dt--side-nav__link', hasCurrent && 'dt--side-nav__link--has-current')}
                  aria-expanded={open}
                  aria-controls={`${id}-group-${i}`}
                  onClick={() => {
                    // In the rail, a group opens the whole navigation with the group open.
                    if (isRail) setRail(false);
                    setOpenGroups({ ...openGroups, [item.label]: !open });
                  }}
                >
                  {GroupIcon && <GroupIcon size={16} aria-hidden className="dt--side-nav__icon" />}
                  <span className="dt--side-nav__text">{item.label}</span>
                  <ChevronDown size={16} aria-hidden className="dt--side-nav__chevron" />
                </button>
                <ul id={`${id}-group-${i}`} className="dt--side-nav__sub" hidden={!open}>
                  {item.items.map((it) => (
                    <li key={it.href}>
                      <SideNavLink item={it} onNavigate={closeMenu} />
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        {collapsible && !small && (
          <button type="button" className="dt--side-nav__link dt--side-nav__collapse" onClick={() => setRail(!isRail)}>
            {isRail ? <PanelLeftOpen size={16} aria-hidden className="dt--side-nav__icon" /> : <PanelLeftClose size={16} aria-hidden className="dt--side-nav__icon" />}
            <span className="dt--side-nav__text">{isRail ? 'Expand navigation' : 'Collapse navigation'}</span>
          </button>
        )}
      </div>
    </nav>
  );
}

export function Content({ children, width = 'fixed' }: { children: ReactNode; width?: 'fixed' | 'fluid' }) {
  return (
    <main id="main-content" tabIndex={-1} className={cx('dt--content', `dt--content--${width}`)}>
      {children}
    </main>
  );
}

// CMP-003 Link

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  inline?: boolean;
}

export function Link({ inline = false, className, ...rest }: LinkProps) {
  return <a className={cx('dt--link', inline && 'dt--link--inline', className)} {...rest} />;
}
