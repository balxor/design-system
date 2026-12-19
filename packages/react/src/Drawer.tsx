import { ChevronDown, ChevronUp, X } from '@balxor/icons';
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { cx, useDtId } from './util';

// CMP-055 Bottom drawer: details at the lower edge of a work area that stays usable.

export interface BottomDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Short text next to the title, such as a count. Stays visible when the drawer is collapsed. */
  summary?: ReactNode;
  /** Height when it opens, as a share of the window: 25, 40 or 60 percent. The user can change it. */
  size?: 'sm' | 'md' | 'lg';
  headingLevel?: 2 | 3;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Buttons in the header, before collapse and close. */
  actions?: ReactNode;
  children: ReactNode;
}

const HEIGHT = { sm: 25, md: 40, lg: 60 } as const;
const MIN = 15;
const MAX = 75;
const STEP = 5;

export function BottomDrawer({ open, onClose, title, summary, size = 'md', headingLevel = 2, defaultCollapsed = false, onCollapsedChange, actions, children }: BottomDrawerProps) {
  const id = useDtId('drawer');
  const [height, setHeight] = useState<number>(HEIGHT[size]);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const ref = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const wasOpen = useRef(open);
  const opener = useRef<HTMLElement | null>(null);
  const Heading = `h${headingLevel}` as 'h2' | 'h3';

  // Focus moves to the title when the user opens the drawer, not when the page starts with it open.
  useEffect(() => {
    if (open && !wasOpen.current) {
      opener.current = document.activeElement as HTMLElement | null;
      heading.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);
  useEffect(() => setHeight(HEIGHT[size]), [size]);

  if (!open) return null;
  const close = () => {
    // Focus returns to the opener only when it is in the drawer. The user may be working elsewhere on the page.
    const inside = ref.current?.contains(document.activeElement);
    onClose();
    if (inside) opener.current?.focus();
  };
  const clamp = (h: number) => Math.round(Math.max(MIN, Math.min(MAX, h)));
  const onResizeKey = (e: KeyboardEvent) => {
    const next = { ArrowUp: height + STEP, ArrowDown: height - STEP, Home: MIN, End: MAX }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setHeight(clamp(next));
  };
  const onResizeStart = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const handle = e.currentTarget;
    const start = { y: e.clientY, height };
    handle.setPointerCapture(e.pointerId);
    const move = (m: globalThis.PointerEvent) => setHeight(clamp(start.height + ((start.y - m.clientY) / window.innerHeight) * 100));
    const end = () => {
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', end);
      handle.removeEventListener('pointercancel', end);
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  };
  const toggle = () => {
    setCollapsed(!collapsed);
    onCollapsedChange?.(!collapsed);
  };
  return (
    <section
      ref={ref}
      className={cx('dt--drawer', collapsed && 'dt--drawer--collapsed')}
      aria-labelledby={`${id}-title`}
      style={collapsed ? undefined : { blockSize: `${height}vh` }}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || e.defaultPrevented) return;
        e.stopPropagation();
        close();
      }}
    >
      {!collapsed && (
        <div
          role="separator"
          aria-orientation="horizontal"
          aria-label={`Height of ${title}`}
          aria-controls={`${id}-body`}
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          aria-valuenow={height}
          aria-valuetext={`${height} percent of the window`}
          tabIndex={0}
          className="dt--drawer__resize"
          onKeyDown={onResizeKey}
          onPointerDown={onResizeStart}
        />
      )}
      <div className="dt--drawer__header">
        <Heading ref={heading} id={`${id}-title`} tabIndex={-1} className="dt--drawer__title">
          {title}
        </Heading>
        {summary && <span className="dt--drawer__summary">{summary}</span>}
        <div className="dt--drawer__actions">
          {actions}
          <button type="button" className="dt--drawer__button" aria-label={collapsed ? `Expand ${title}` : `Collapse ${title}`} aria-expanded={!collapsed} aria-controls={`${id}-body`} onClick={toggle}>
            {collapsed ? <ChevronUp size={16} aria-hidden /> : <ChevronDown size={16} aria-hidden />}
          </button>
          <button type="button" className="dt--drawer__button" aria-label={`Close ${title}`} onClick={close}>
            <X size={16} aria-hidden />
          </button>
        </div>
      </div>
      <div id={`${id}-body`} className="dt--drawer__body" hidden={collapsed} tabIndex={0} role="group" aria-labelledby={`${id}-title`}>
        {children}
      </div>
    </section>
  );
}
