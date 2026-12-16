import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Bell, CircleCheck, CircleX, Info, TriangleAlert, X } from '@dtrust/icons';
import { cx, useDtId } from './util';

// Product-wide messages (PAT-009): the banner variant of CMP-015 and the notification panel, CMP-037.

const ICON = { error: CircleX, warning: TriangleAlert, success: CircleCheck, info: Info } as const;
const KIND_NAME = { error: 'Error', warning: 'Warning', success: 'Success', info: 'Information' } as const;

export interface BannerProps {
  /** Info for planned events, warning for a degraded service, error for an outage. */
  kind: 'info' | 'warning' | 'error';
  /** States the event, such as "Scheduled maintenance". */
  title: string;
  /** When it happens and what the user can do, in one line. */
  children?: ReactNode;
  /** A link to details, such as a status page. */
  action?: ReactNode;
  /** Shows a close button. Leave out for an outage that stays until it is resolved. */
  onClose?: () => void;
}

/** CMP-015 Banner: one message for every user, across the full width below the header. One banner at a time. */
export function Banner({ kind, title, children, action, onClose }: BannerProps) {
  const Icon = ICON[kind];
  return (
    <div className={cx('dt--banner', `dt--notification--${kind}`)} role={kind === 'error' ? 'alert' : 'status'}>
      <Icon size={16} className="dt--notification__icon" aria-label={KIND_NAME[kind]} role="img" />
      <p className="dt--banner__text">
        <span className="dt--notification__title">{title}</span> {children}
      </p>
      {action && <span className="dt--banner__action">{action}</span>}
      {onClose && (
        <button type="button" className="dt--notification__close dt--banner__close" aria-label="Close banner" onClick={onClose}>
          <X size={16} aria-hidden />
        </button>
      )}
    </div>
  );
}

export interface NotificationItem {
  id: string;
  title: string;
  description?: string;
  /** Shown as written, such as "5 min ago". */
  time: string;
  kind?: keyof typeof ICON;
  unread?: boolean;
}

export interface NotificationPanelProps {
  items: NotificationItem[];
  /** Opens the item, for example its alert page. The panel closes. */
  onSelect?: (item: NotificationItem) => void;
  onMarkAllRead?: () => void;
  /** Link to the full list. */
  viewAllHref?: string;
  /** Opens the panel on first render, for stories and screenshots. */
  defaultOpen?: boolean;
}

/** CMP-037 Notification panel: a header action with an unread count and a panel of recent notifications. */
export function NotificationPanel({ items, onSelect, onMarkAllRead, viewAllHref, defaultOpen = false }: NotificationPanelProps) {
  const id = useDtId('notifications');
  const [open, setOpen] = useState(defaultOpen);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const unread = items.filter((i) => i.unread).length;
  const badge = unread > 99 ? '99+' : String(unread);

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) button.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    if (!defaultOpen) panel.current?.focus({ preventScroll: true });
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !button.current?.contains(t)) close(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <div className="dt--notification-panel">
      <button
        ref={button}
        type="button"
        className="dt--header__action"
        aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
        aria-expanded={open}
        aria-controls={open ? `${id}-panel` : undefined}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <Bell size={20} aria-hidden />
        {unread > 0 && (
          <span className="dt--header__badge" aria-hidden>
            {badge}
          </span>
        )}
      </button>
      {open && (
        <div
          ref={panel}
          id={`${id}-panel`}
          className="dt--notification-panel__panel"
          role="dialog"
          aria-labelledby={`${id}-title`}
          tabIndex={-1}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.stopPropagation();
              close();
            }
          }}
        >
          <div className="dt--notification-panel__header">
            <h2 id={`${id}-title`} className="dt--notification-panel__title">
              Notifications
            </h2>
            {onMarkAllRead && unread > 0 && (
              <button type="button" className="dt--notification-panel__text-button" onClick={onMarkAllRead}>
                Mark all as read
              </button>
            )}
          </div>
          {items.length === 0 ? (
            <p className="dt--notification-panel__empty">No notifications. New alerts and updates appear here.</p>
          ) : (
            <ul className="dt--notification-panel__list">
              {items.map((item) => {
                const Icon = ICON[item.kind ?? 'info'];
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={cx('dt--notification-panel__item', item.unread && 'dt--notification-panel__item--unread', `dt--notification--${item.kind ?? 'info'}`)}
                      onClick={() => {
                        onSelect?.(item);
                        close();
                      }}
                    >
                      <Icon size={16} className="dt--notification__icon" aria-label={KIND_NAME[item.kind ?? 'info']} role="img" />
                      <span className="dt--notification-panel__body">
                        <span className="dt--notification-panel__item-title">
                          {item.unread && <span className="dt--visually-hidden">Unread: </span>}
                          {item.title}
                        </span>
                        {item.description && <span className="dt--notification-panel__description">{item.description}</span>}
                        <span className="dt--notification-panel__time">{item.time}</span>
                      </span>
                      {item.unread && <span className="dt--notification-panel__dot" aria-hidden />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          {viewAllHref && (
            <div className="dt--notification-panel__footer">
              <a className="dt--link" href={viewAllHref}>
                View all notifications
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
