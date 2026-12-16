import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cx } from './util';

// CMP-014 UI shell: header and side navigation

export interface HeaderProps {
  productName: string;
  /** Global actions on the right, such as the command palette button. */
  children?: ReactNode;
  href?: string;
  /** The header is a theme zone (FND-003). Gray 100 by default, whatever the page theme. */
  theme?: 'white' | 'g10' | 'g90' | 'g100';
}

export function Header({ productName, children, href = '#', theme = 'g100' }: HeaderProps) {
  return (
    <header className="dt--header" data-dt-theme={theme}>
      <a className="dt--skip-link" href="#main-content">
        Skip to main content
      </a>
      <a className="dt--header__name" href={href}>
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
}

export function SideNav({ label, items }: { label: string; items: SideNavItem[] }) {
  return (
    <nav className="dt--side-nav" aria-label={label}>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className={cx('dt--side-nav__link', item.current && 'dt--side-nav__link--current')}
              aria-current={item.current ? 'page' : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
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
