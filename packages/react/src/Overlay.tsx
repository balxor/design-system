import { cloneElement, useEffect, useLayoutEffect, useRef, useState, type ComponentType, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactElement, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, ChevronRight, EllipsisVertical, Info, X } from '@balxor/icons';
import { Button, type ButtonKind } from './Button';
import type { TagColor } from './Display';
import { cx, initials, useDtId, type ControlSize } from './util';

// Dialog behavior shared by CMP-020 Modal and CMP-021 Side panel (PAT-008).

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function useDialog(open: boolean, onClose: () => void, ref: RefObject<HTMLElement | null>, trap: boolean) {
  const opener = useRef<HTMLElement | null>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement | null;
    const el = ref.current;
    const first = el?.querySelector<HTMLElement>('[data-dt-autofocus]') ?? el?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? el)?.focus();
    const previousOverflow = document.body.style.overflow;
    if (trap) document.body.style.overflow = 'hidden';
    return () => {
      if (trap) document.body.style.overflow = previousOverflow;
      opener.current?.focus();
    };
  }, [open, ref, trap]);

  return (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      close.current();
      return;
    }
    if (!trap || e.key !== 'Tab' || !ref.current) return;
    const items = [...ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
    if (!items.length) return;
    const [first, last] = [items[0], items[items.length - 1]];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
}

// CMP-020 Modal

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Small text above the title, such as the record the modal acts on. */
  label?: string;
  /** Passive: information only. Transactional: Cancel and a primary action. Danger: confirms a destructive action. */
  kind?: 'passive' | 'transactional' | 'danger';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Label of the primary action, such as "Contain host". */
  primaryText?: string;
  onPrimary?: () => void;
  secondaryText?: string;
  /** Shows inline loading in the primary button. */
  loading?: boolean;
  loadingText?: string;
  primaryDisabled?: boolean;
  children?: ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  label,
  kind = 'transactional',
  size = 'sm',
  primaryText,
  onPrimary,
  secondaryText = 'Cancel',
  loading = false,
  loadingText,
  primaryDisabled = false,
  children,
}: ModalProps) {
  const id = useDtId('modal');
  const ref = useRef<HTMLDivElement>(null);
  const onKeyDown = useDialog(open, onClose, ref, true);
  if (!open) return null;
  const primaryKind: ButtonKind = kind === 'danger' ? 'danger' : 'primary';
  return createPortal(
    <div className="dt--modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && kind === 'passive' && onClose()}>
      <div
        ref={ref}
        className={cx('dt--modal', `dt--modal--${size}`)}
        role={kind === 'danger' ? 'alertdialog' : 'dialog'}
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={children ? `${id}-body` : undefined}
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        <div className="dt--modal__header">
          <div>
            {label && <p className="dt--modal__label">{label}</p>}
            <h2 id={`${id}-title`} className="dt--modal__title">
              {title}
            </h2>
          </div>
          <button type="button" className="dt--modal__close" aria-label="Close" onClick={onClose}>
            <X size={20} aria-hidden />
          </button>
        </div>
        {children && (
          <div id={`${id}-body`} className="dt--modal__body">
            {children}
          </div>
        )}
        {kind !== 'passive' && primaryText && (
          <div className="dt--modal__footer">
            <Button kind="secondary" size="lg" onClick={onClose}>
              {secondaryText}
            </Button>
            <Button kind={primaryKind} size="lg" onClick={onPrimary} loading={loading} loadingText={loadingText} disabled={primaryDisabled} data-dt-autofocus={kind === 'danger' ? undefined : true}>
              {primaryText}
            </Button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

// CMP-021 Side panel

export interface SidePanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Overlay covers the page and blocks it. Push sits beside the content; the product places it in its layout. */
  variant?: 'overlay' | 'push';
  /** Buttons in the footer, such as Cancel and Save. */
  actions?: ReactNode;
  children: ReactNode;
}

export function SidePanel({ open, onClose, title, subtitle, size = 'md', variant = 'overlay', actions, children }: SidePanelProps) {
  const id = useDtId('side-panel');
  const ref = useRef<HTMLElement>(null);
  const overlay = variant === 'overlay';
  const onKeyDown = useDialog(open, onClose, ref, overlay);
  if (!open) return null;
  const Tag = overlay ? 'div' : 'aside';
  const panel = (
    <Tag
      ref={ref as RefObject<HTMLDivElement>}
      className={cx('dt--side-panel', `dt--side-panel--${size}`, `dt--side-panel--${variant}`)}
      role={overlay ? 'dialog' : undefined}
      aria-modal={overlay ? true : undefined}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      onKeyDown={onKeyDown}
    >
      <div className="dt--side-panel__header">
        <div>
          <h2 id={`${id}-title`} className="dt--side-panel__title">
            {title}
          </h2>
          {subtitle && <p className="dt--side-panel__subtitle">{subtitle}</p>}
        </div>
        <button type="button" className="dt--modal__close" aria-label="Close panel" onClick={onClose}>
          <X size={20} aria-hidden />
        </button>
      </div>
      <div className="dt--side-panel__body">{children}</div>
      {actions && <div className="dt--side-panel__footer">{actions}</div>}
    </Tag>
  );
  if (!overlay) return panel;
  return createPortal(
    <div className="dt--side-panel-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      {panel}
    </div>,
    document.body,
  );
}

// CMP-022 Popover, tooltip and toggletip

export function useDismiss(open: boolean, close: (returnFocus: boolean) => void, refs: RefObject<HTMLElement | null>[]) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: globalThis.PointerEvent) => {
      if (!refs.some((r) => r.current?.contains(e.target as Node))) close(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
}

export interface TooltipProps {
  /** One line that names or describes the trigger. No links or controls. */
  label: string;
  /** One focusable element, such as a button. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  align?: 'top' | 'bottom';
}

export function Tooltip({ label, children, align = 'top' }: TooltipProps) {
  const id = useDtId('tooltip');
  const [open, setOpen] = useState(false);
  return (
    <span
      className="dt--tooltip-anchor"
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      {cloneElement(children, { 'aria-describedby': id })}
      <span id={id} role="tooltip" className={cx('dt--tooltip-popup', `dt--tooltip-popup--${align}`)} hidden={!open}>
        {label}
      </span>
    </span>
  );
}

export interface ToggletipProps {
  /** Name of the info button, such as "About mean time to respond". */
  label: string;
  children: ReactNode;
  /** A link to more information. */
  action?: ReactNode;
}

export function Toggletip({ label, children, action }: ToggletipProps) {
  const id = useDtId('toggletip');
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) button.current?.focus();
  };
  useDismiss(open, close, [button, box]);
  return (
    <span className="dt--toggletip" onKeyDown={(e) => e.key === 'Escape' && open && (e.stopPropagation(), close(true))}>
      <button ref={button} type="button" className="dt--toggletip__button" aria-label={label} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <Info size={16} aria-hidden />
      </button>
      <div ref={box} id={id} className="dt--toggletip__content dt--floating" hidden={!open}>
        <div aria-live="polite">{open && children}</div>
        {open && action && <div className="dt--floating__action">{action}</div>}
      </div>
    </span>
  );
}

export interface PopoverProps {
  /** Label of the trigger button. It also names the popover. */
  label: string;
  icon?: ComponentType<{ size?: number; 'aria-hidden'?: boolean }>;
  kind?: ButtonKind;
  size?: ControlSize;
  align?: 'start' | 'end';
  /** Shows only the trigger's icon. The label becomes its accessible name and tooltip. */
  hideLabel?: boolean;
  /** Content or controls, such as a filter form. */
  children: ReactNode | ((close: () => void) => ReactNode);
}

export function Popover({ label, icon, kind = 'ghost', size = 'md', align = 'start', hideLabel = false, children }: PopoverProps) {
  const id = useDtId('popover');
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) button.current?.focus();
  };
  useDismiss(open, close, [button, box]);
  useEffect(() => {
    if (open) box.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
  }, [open]);
  // On a narrow page the popover opens to the other side, so that it stays inside the window.
  const [side, setSide] = useState(align);
  useLayoutEffect(() => {
    if (!open) return setSide(align);
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    if (rect.left < 0) setSide('start');
    else if (rect.right > document.documentElement.clientWidth && rect.width > 0) setSide('end');
  }, [open, align]);
  return (
    <span className="dt--popover-anchor" onKeyDown={(e) => e.key === 'Escape' && open && (e.stopPropagation(), close(true))}>
      <Button ref={button} kind={kind} size={size} icon={icon ?? ChevronDown} hideLabel={hideLabel} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {label}
      </Button>
      {open && (
        <div ref={box} id={id} role="dialog" aria-label={label} className={cx('dt--popover', 'dt--floating', `dt--floating--${side}`)}>
          {typeof children === 'function' ? children(() => close(true)) : children}
        </div>
      )}
    </span>
  );
}

// CMP-018 Tag, operational variant

export interface OperationalTagProps {
  children: string;
  color?: TagColor;
  size?: 'md' | 'lg';
  disabled?: boolean;
  /** The detail shown in the popover. */
  details: ReactNode;
}

/** A tag that opens a popover with more detail. */
export function OperationalTag({ children, color = 'gray', size = 'md', disabled = false, details }: OperationalTagProps) {
  const id = useDtId('tag');
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) button.current?.focus();
  };
  useDismiss(open, close, [button, box]);
  useEffect(() => {
    if (open) (box.current?.querySelector<HTMLElement>(FOCUSABLE) ?? box.current)?.focus();
  }, [open]);
  return (
    <span className="dt--popover-anchor" onKeyDown={(e) => e.key === 'Escape' && open && (e.stopPropagation(), close(true))}>
      <button
        ref={button}
        type="button"
        className={cx('dt--tag', `dt--tag--${color}`, `dt--tag--${size}`, 'dt--tag--operational')}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        disabled={disabled}
        onClick={() => setOpen(!open)}
      >
        {children}
        <ChevronDown size={16} aria-hidden />
      </button>
      {open && (
        <div ref={box} id={id} role="dialog" aria-label={children} tabIndex={-1} className="dt--popover dt--floating dt--floating--start">
          {details}
        </div>
      )}
    </span>
  );
}

// CMP-023 Menu

export interface MenuItem {
  label: string;
  onSelect?: () => void;
  /** A link item, such as a collapsed breadcrumb level. */
  href?: string;
  disabled?: boolean;
  /** A destructive action. It goes last, after a divider. */
  danger?: boolean;
  /** Draws a divider above the item. */
  divider?: boolean;
  shortcut?: string;
  /** Opens a submenu with these items. Use one level. */
  items?: MenuItem[];
  /** An option that is on or off. A check mark shows that it is on. Leave it out for an action. */
  checked?: boolean;
  /** With `checked`: one choice out of several, such as a sort order. */
  radio?: boolean;
}

interface MenuProps {
  items: MenuItem[];
  size?: ControlSize;
  align?: 'start' | 'end';
}

/** `contextual`: the trigger is an area, so a press inside it also closes the menu. */
function useMenu(items: MenuItem[], contextual = false) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  // Only the items of this menu, not those of an open submenu.
  const itemNodes = () => [...(list.current?.querySelectorAll<HTMLElement>(':scope > li > [role^="menuitem"]') ?? [])];
  const focusAt = (i: number) => itemNodes()[i]?.focus();
  const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) trigger.current?.focus();
  };
  useDismiss(open, close, contextual ? [list] : [trigger, list]);
  const pending = useRef<'first' | 'last' | null>(null);
  /** Without a position, the menu opens and focus stays where it is, as for a submenu under the pointer. */
  const openAt = (which: 'first' | 'last' | null) => {
    if (open && which) focusAt(which === 'first' ? enabled[0] : enabled[enabled.length - 1]);
    pending.current = open ? null : which;
    setOpen(true);
  };
  useEffect(() => {
    if (!open || !pending.current) return;
    focusAt(pending.current === 'first' ? enabled[0] : enabled[enabled.length - 1]);
    pending.current = null;
  });
  const onTriggerKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openAt('first');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      openAt('last');
    }
  };
  const onMenuKey = (e: KeyboardEvent) => {
    const nodes = itemNodes();
    const at = nodes.indexOf(document.activeElement as HTMLElement);
    const pos = enabled.indexOf(at);
    const move = (p: number) => focusAt(enabled[(p + enabled.length) % enabled.length]);
    if (e.key === 'ArrowDown') move(pos + 1);
    else if (e.key === 'ArrowUp') move(pos - 1);
    else if (e.key === 'Home') move(0);
    else if (e.key === 'End') move(enabled.length - 1);
    else if (e.key === 'Escape') {
      e.stopPropagation();
      close(true);
    } else if (e.key === 'Tab') {
      close(false);
      return;
    } else if (e.key.length === 1 && /\S/.test(e.key)) {
      const order = [...enabled.slice(pos + 1), ...enabled.slice(0, pos + 1)];
      const hit = order.find((i) => items[i].label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (hit !== undefined) focusAt(hit);
    } else return;
    e.preventDefault();
  };
  return { open, openAt, trigger, list, close, onTriggerKey, onMenuKey };
}

/** An item that opens a submenu: on a click, with Right or Enter, or after the pointer rests on it. */
function SubmenuItem({ item, className, leading, size, active, onActive, closeAll }: { item: MenuItem; className: string; leading: ReactNode; size?: ControlSize; active: boolean; onActive: (active: boolean) => void; closeAll: (r: boolean) => void }) {
  const id = useDtId('submenu');
  const m = useMenu(item.items ?? []);
  const [side, setSide] = useState<'end' | 'start'>('end');
  const [lift, setLift] = useState(0);
  useEffect(() => {
    if (active) m.openAt(null);
    else m.close(false);
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps
  // Opens to the other side, or higher, when the submenu does not fit in the window.
  useLayoutEffect(() => {
    if (!m.open) {
      setSide('end');
      setLift(0);
      return;
    }
    const box = m.list.current?.getBoundingClientRect();
    if (!box) return;
    if (box.right > window.innerWidth) setSide('start');
    if (box.bottom > window.innerHeight) setLift(Math.min(box.bottom - window.innerHeight, box.top));
  }, [m.open]); // eslint-disable-line react-hooks/exhaustive-deps
  const open = () => {
    m.openAt('first');
    onActive(true);
  };
  const onKey = (e: KeyboardEvent) => {
    // The menu that holds this one must not act on the same key.
    e.stopPropagation();
    if (e.key === 'ArrowLeft' || e.key === 'Escape') {
      e.preventDefault();
      m.close(true);
      onActive(false);
    } else if (e.key === 'Tab') closeAll(false);
    else m.onMenuKey(e);
  };
  return (
    <>
      <button
        ref={m.trigger}
        id={`${id}-trigger`}
        type="button"
        role="menuitem"
        tabIndex={-1}
        className={cx(className, m.open && 'dt--menu__item--open')}
        aria-haspopup="menu"
        aria-expanded={m.open}
        aria-controls={m.open ? id : undefined}
        aria-disabled={item.disabled || undefined}
        onClick={() => !item.disabled && open()}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowRight' || item.disabled) return;
          e.preventDefault();
          e.stopPropagation();
          open();
        }}
      >
        {leading}
        <ChevronRight size={16} aria-hidden />
      </button>
      {m.open && (
        <MenuList
          id={id}
          labelledBy={`${id}-trigger`}
          items={item.items ?? []}
          size={size}
          list={m.list}
          onKey={onKey}
          close={closeAll}
          className={cx('dt--floating dt--menu--sub', side === 'start' && 'dt--menu--sub-start')}
          style={lift ? { marginBlockStart: -lift } : undefined}
          inline
        />
      )}
    </>
  );
}

const HOVER_DELAY = 150;

function MenuList({ id, labelledBy, label, items, size, align, list, onKey, close, inline = false, className: menuClass, style }: MenuProps & { id: string; labelledBy?: string; label?: string; list: RefObject<HTMLUListElement | null>; onKey: (e: KeyboardEvent) => void; close: (r: boolean) => void; inline?: boolean; className?: string; style?: CSSProperties }) {
  const [submenu, setSubmenu] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  // On a narrow page the menu opens to the other side, so that it stays inside the window.
  const [side, setSide] = useState(align ?? 'end');
  useLayoutEffect(() => {
    const box = list.current?.getBoundingClientRect();
    if (inline || !box) return;
    if (box.left < 0) setSide('start');
    else if (box.right > document.documentElement.clientWidth && box.width > 0) setSide('end');
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const hasSubmenu = items.some((i) => i.items);
  // When one item can have a check mark, every label leaves room for it, so the labels line up.
  const hasChecks = items.some((i) => i.checked !== undefined);
  return (
    <ul ref={list} id={id} role="menu" aria-labelledby={labelledBy} aria-label={label} style={style} className={cx('dt--menu', !inline && 'dt--floating', !inline && `dt--floating--${side}`, menuClass)} onKeyDown={onKey}>
      {items.map((item, i) => {
        const className = cx('dt--menu__item', `dt--size-${size ?? 'md'}`, item.danger && 'dt--menu__item--danger');
        const select = () => {
          if (item.disabled) return;
          close(true);
          item.onSelect?.();
        };
        const text = hasChecks ? (
          <span className="dt--menu__label">
            <span className="dt--menu__check">{item.checked && <Check size={16} aria-hidden />}</span>
            {item.label}
          </span>
        ) : (
          <span>{item.label}</span>
        );
        const hover = hasSubmenu
          ? {
              onPointerEnter: (e: PointerEvent) => {
                if (e.pointerType !== 'mouse') return;
                clearTimeout(timer.current);
                timer.current = setTimeout(() => setSubmenu(item.items && !item.disabled ? i : null), HOVER_DELAY);
              },
              onPointerLeave: () => clearTimeout(timer.current),
              onFocus: () => submenu !== null && submenu !== i && setSubmenu(null),
            }
          : undefined;
        return (
          <li key={item.label} role="none" className={cx(item.divider && 'dt--menu__divider', item.items && 'dt--menu__parent')} {...hover}>
            {item.items ? (
              <SubmenuItem item={item} className={className} leading={text} size={size} active={submenu === i} onActive={(on) => setSubmenu(on ? i : null)} closeAll={close} />
            ) : item.href && !item.disabled ? (
              <a role="menuitem" tabIndex={-1} className={className} href={item.href} onClick={() => close(false)}>
                {hasChecks ? text : item.label}
              </a>
            ) : (
              <button
                type="button"
                role={item.checked === undefined ? 'menuitem' : item.radio ? 'menuitemradio' : 'menuitemcheckbox'}
                aria-checked={item.checked}
                tabIndex={-1}
                className={className}
                aria-disabled={item.disabled || undefined}
                onClick={select}
              >
                {text}
                {item.shortcut && <kbd className="dt--menu__shortcut">{item.shortcut}</kbd>}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export interface OverflowMenuProps extends MenuProps {
  /** Names the icon button, such as "Actions for host-sample-01". */
  label: string;
}

/** Overflow menu: opened by an icon button with three dots. */
export function OverflowMenu({ label, items, size = 'md', align = 'end' }: OverflowMenuProps) {
  const id = useDtId('menu');
  const m = useMenu(items);
  return (
    <span className="dt--menu-anchor">
      <button
        ref={m.trigger}
        id={`${id}-trigger`}
        type="button"
        className={cx('dt--overflow-menu', `dt--size-${size}`)}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={m.open}
        aria-controls={m.open ? id : undefined}
        onClick={() => (m.open ? m.close(false) : m.openAt('first'))}
        onKeyDown={m.onTriggerKey}
      >
        <EllipsisVertical size={16} aria-hidden />
      </button>
      {m.open && <MenuList id={id} labelledBy={`${id}-trigger`} items={items} size={size} align={align} list={m.list} onKey={m.onMenuKey} close={m.close} />}
    </span>
  );
}

export interface MenuButtonProps extends MenuProps {
  label: string;
  kind?: ButtonKind;
}

/** Menu button: a button with a label and a chevron. */
export function MenuButton({ label, items, kind = 'tertiary', size = 'md', align = 'start' }: MenuButtonProps) {
  const id = useDtId('menu');
  const m = useMenu(items);
  return (
    <span className="dt--menu-anchor">
      <Button
        ref={m.trigger}
        id={`${id}-trigger`}
        kind={kind}
        size={size}
        icon={ChevronDown}
        aria-haspopup="menu"
        aria-expanded={m.open}
        aria-controls={m.open ? id : undefined}
        onClick={() => (m.open ? m.close(false) : m.openAt('first'))}
        onKeyDown={m.onTriggerKey}
      >
        {label}
      </Button>
      {m.open && <MenuList id={id} labelledBy={`${id}-trigger`} items={items} size={size} align={align} list={m.list} onKey={m.onMenuKey} close={m.close} />}
    </span>
  );
}

// CMP-068 Split button

export interface SplitButtonProps extends MenuProps {
  /** The main action, such as "Save rule". */
  label: string;
  onClick: () => void;
  /** Icon of the main action. */
  icon?: ComponentType<{ size?: number; 'aria-hidden'?: boolean }>;
  kind?: 'primary' | 'secondary' | 'tertiary';
  /** Names the button that opens the menu. "More options for" and the label unless given. */
  menuLabel?: string;
  /** Blocks both buttons. An action that is not available on its own is disabled in `items`. */
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
}

/** A button for the main action, joined to a button that opens a menu with variants of that action. */
export function SplitButton({ label, onClick, icon, items, kind = 'primary', size = 'md', align = 'end', menuLabel = `More options for ${label}`, disabled = false, loading = false, loadingText }: SplitButtonProps) {
  const id = useDtId('split');
  const m = useMenu(items);
  return (
    <span className={cx('dt--menu-anchor dt--split', `dt--split--${kind}`)}>
      <Button kind={kind} size={size} icon={icon} onClick={onClick} disabled={disabled} loading={loading} loadingText={loadingText}>
        {label}
      </Button>
      <Button
        ref={m.trigger}
        id={`${id}-trigger`}
        className={cx('dt--split__toggle', m.open && 'dt--split__toggle--open')}
        kind={kind}
        size={size}
        icon={ChevronDown}
        hideLabel
        disabled={disabled || loading}
        aria-haspopup="menu"
        aria-expanded={m.open}
        aria-controls={m.open ? id : undefined}
        onClick={() => (m.open ? m.close(false) : m.openAt('first'))}
        onKeyDown={m.onTriggerKey}
      >
        {menuLabel}
      </Button>
      {m.open && <MenuList id={id} labelledBy={`${id}-trigger`} items={items} size={size} align={align} list={m.list} onKey={m.onMenuKey} close={m.close} />}
    </span>
  );
}

export interface ContextMenuProps {
  /** Names the menu, such as "Actions for the host". */
  label: string;
  /**
   * The actions, or a function that returns them for the element under the pointer, such as a table row.
   * The browser menu opens as usual when there are no actions. Every action is also available elsewhere on the page.
   */
  items: MenuItem[] | ((target: Element) => MenuItem[]);
  size?: ControlSize;
  /** The area that has the menu. */
  children: ReactNode;
}

/** Context menu: opened by a right click, the Menu key or Shift+F10. */
export function ContextMenu({ label, items, size = 'md', children }: ContextMenuProps) {
  const id = useDtId('context-menu');
  const [current, setCurrent] = useState<MenuItem[]>([]);
  const [at, setAt] = useState({ x: 0, y: 0 });
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const m = useMenu(current, true);
  const close = (returnFocus: boolean) => {
    m.close(false);
    if (returnFocus) opener.current?.focus();
    opener.current = null;
  };

  // Keeps the menu inside the window.
  useLayoutEffect(() => {
    const el = box.current;
    if (!m.open || !el) return;
    const { width, height } = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(at.x, window.innerWidth - width));
    const y = Math.max(0, Math.min(at.y, window.innerHeight - height));
    if (x !== at.x || y !== at.y) setAt({ x, y });
  }, [m.open, at]);

  // The menu does not follow the page, so scrolling closes it.
  useEffect(() => {
    if (!m.open) return;
    const onScroll = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) m.close(false);
    };
    window.addEventListener('scroll', onScroll, true);
    return () => window.removeEventListener('scroll', onScroll, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m.open]);

  const onContextMenu = (e: MouseEvent<HTMLDivElement>) => {
    if (box.current?.contains(e.target as Node)) return e.preventDefault();
    const target = e.target as Element;
    const next = typeof items === 'function' ? items(target) : items;
    if (!next.length) return close(false);
    e.preventDefault();
    // A second right click finds focus on the page itself, because the first menu is gone. The first opener stays.
    if (document.activeElement && document.activeElement !== document.body) opener.current = document.activeElement as HTMLElement;
    // Some browsers report no position for a key press. The menu then opens at the focused element.
    const rect = target.getBoundingClientRect();
    setAt(e.clientX === 0 && e.clientY === 0 ? { x: rect.left, y: rect.bottom } : { x: e.clientX, y: e.clientY });
    setCurrent(next);
    m.openAt('first');
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'Escape') return m.onMenuKey(e);
    e.preventDefault();
    e.stopPropagation();
    close(true);
  };

  return (
    <div onContextMenu={onContextMenu}>
      {children}
      {m.open && (
        <div ref={box} className="dt--floating dt--context-menu" style={{ left: at.x, top: at.y }}>
          <MenuList id={id} label={label} items={current} size={size} list={m.list} onKey={onKey} close={close} inline />
        </div>
      )}
    </div>
  );
}

// CMP-014 UI shell, header user menu

export interface HeaderUserMenuProps {
  /** Such as "Rina Hartono (sample)". */
  name: string;
  /** A second line, such as the role or the organization. */
  detail?: string;
  items: MenuItem[];
}

/** The user menu at the end of the header: who is signed in, and account actions such as signing out. */
export function HeaderUserMenu({ name, detail, items }: HeaderUserMenuProps) {
  const id = useDtId('user-menu');
  const m = useMenu(items);
  return (
    <span className="dt--menu-anchor">
      <button
        ref={m.trigger}
        id={`${id}-trigger`}
        type="button"
        className="dt--header__action"
        aria-label={`User menu, ${name}`}
        aria-haspopup="menu"
        aria-expanded={m.open}
        aria-controls={m.open ? id : undefined}
        onClick={() => (m.open ? m.close(false) : m.openAt('first'))}
        onKeyDown={m.onTriggerKey}
      >
        <span className="dt--user-avatar" aria-hidden>
          {initials(name)}
        </span>
      </button>
      {m.open && (
        <div className="dt--floating dt--floating--end dt--user-menu">
          <div className="dt--user-menu__who" id={`${id}-who`}>
            <span className="dt--user-menu__name">{name}</span>
            {detail && <span className="dt--user-menu__detail">{detail}</span>}
          </div>
          <MenuList id={id} labelledBy={`${id}-who`} items={items} size="md" align="end" list={m.list} onKey={m.onMenuKey} close={m.close} inline />
        </div>
      )}
    </span>
  );
}
