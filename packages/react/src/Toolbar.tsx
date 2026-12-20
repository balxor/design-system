import { useEffect, useLayoutEffect, useRef, useState, type ComponentType, type KeyboardEvent } from 'react';
import { Button } from './Button';
import { OverflowMenu } from './Overlay';
import { cx, type ControlSize } from './util';

// CMP-061 Toolbar

export interface ToolbarItem {
  id: string;
  label: string;
  onSelect: () => void;
  icon?: ComponentType<{ size?: number; 'aria-hidden'?: boolean }>;
  /** Shows only the icon. The label becomes the accessible name and the tooltip. */
  iconOnly?: boolean;
  disabled?: boolean;
  /** For an item that is on or off, such as a filter. Leave it out for an action. */
  pressed?: boolean;
  /** Starts a new group, with a divider before the item. */
  divider?: boolean;
}

export interface ToolbarProps {
  /** Names the toolbar, such as "Actions for the rules". */
  label: string;
  /** Most used first. Items that do not fit move into a menu, from the end. */
  items: ToolbarItem[];
  size?: ControlSize;
  /** Name of the menu button. */
  moreLabel?: string;
}

export function Toolbar({ label, items, size = 'md', moreLabel = 'More actions' }: ToolbarProps) {
  const bar = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(items.length);

  // Items in the menu stay in the bar, hidden, so that their width is known when the bar grows again.
  useLayoutEffect(() => {
    const el = bar.current;
    if (!el) return;
    const measure = () => {
      const room = el.clientWidth;
      const nodes = [...el.querySelectorAll<HTMLElement>(':scope > .dt--toolbar__item')];
      const widths = nodes.map((n) => n.offsetWidth);
      if (!room) return setFits(nodes.length);
      if (widths.reduce((a, b) => a + b, 0) <= room) return setFits(nodes.length);
      // The menu button is as wide as an item is high.
      let left = room - (nodes[0]?.offsetHeight ?? 0);
      let n = 0;
      while (n < widths.length && widths[n] <= left) left -= widths[n++];
      setFits(n);
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    [el, ...el.querySelectorAll(':scope > .dt--toolbar__item')].forEach((n) => ro.observe(n));
    return () => ro.disconnect();
  }, [items, size]);

  // The toolbar is one stop in the tab order; the arrow keys move inside it.
  const controls = () =>
    [...(bar.current?.querySelectorAll<HTMLButtonElement>(':scope > .dt--toolbar__item:not(.dt--toolbar__item--hidden) > button, :scope > .dt--menu-anchor > button') ?? [])].filter((b) => !b.disabled);
  const setStop = (to?: Element | null) => {
    const all = controls();
    const stop = all.find((b) => b === to) ?? all.find((b) => b.dataset.stop) ?? all[0];
    for (const b of all) {
      b.tabIndex = b === stop ? 0 : -1;
      if (b === stop) b.dataset.stop = 'true';
      else delete b.dataset.stop;
    }
  };
  useEffect(() => setStop());
  const onKey = (e: KeyboardEvent) => {
    const all = controls();
    const at = all.indexOf(e.target as HTMLButtonElement);
    // Keys in the open menu belong to the menu.
    if (at < 0) return;
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: all.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    all[(next + all.length) % all.length].focus();
  };

  const inMenu = items.slice(fits);
  return (
    <div ref={bar} role="toolbar" aria-label={label} className={cx('dt--toolbar', `dt--size-${size}`)} onKeyDown={onKey} onFocus={(e) => setStop(controls().find((b) => b === (e.target as Element)))}>
      {items.map((item, i) => (
        <span key={item.id} className={cx('dt--toolbar__item', item.divider && i > 0 && 'dt--toolbar__item--divider', i >= fits && 'dt--toolbar__item--hidden')}>
          <Button kind="ghost" size={size} icon={item.icon} hideLabel={item.iconOnly && !!item.icon} disabled={item.disabled} aria-pressed={item.pressed} onClick={item.onSelect}>
            {item.label}
          </Button>
        </span>
      ))}
      {inMenu.length > 0 && (
        <OverflowMenu
          label={moreLabel}
          size={size}
          items={inMenu.map((item, i) => ({ label: item.label, onSelect: item.onSelect, disabled: item.disabled, checked: item.pressed, divider: item.divider && i > 0 }))}
        />
      )}
    </div>
  );
}
