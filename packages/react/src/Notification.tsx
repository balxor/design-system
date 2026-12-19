import type { ReactNode } from 'react';
import { CircleCheck, X, CircleX, Info, TriangleAlert } from '@balxor/icons';
import { cx } from './util';

// CMP-015 Notification, inline and actionable variants

export type NotificationKind = 'error' | 'warning' | 'success' | 'info';

const ICON = { error: CircleX, warning: TriangleAlert, success: CircleCheck, info: Info } as const;
const KIND_NAME = { error: 'Error', warning: 'Warning', success: 'Success', info: 'Information' } as const;

export interface InlineNotificationProps {
  kind: NotificationKind;
  /** States the result, such as "Contract saved". */
  title: string;
  /** What the user can do next. */
  children?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  /** Shows a close button. Leave out for a callout that does not close. */
  onClose?: () => void;
}

export function InlineNotification({ kind, title, children, actionLabel, onAction, onClose }: InlineNotificationProps) {
  const Icon = ICON[kind];
  return (
    <div className={cx('dt--notification', `dt--notification--${kind}`)} role={kind === 'error' ? 'alert' : 'status'}>
      <Icon size={20} className="dt--notification__icon" aria-label={KIND_NAME[kind]} role="img" />
      <div className="dt--notification__text">
        <span className="dt--notification__title">{title}</span>
        {children && <span className="dt--notification__body">{children}</span>}
      </div>
      {actionLabel && onAction && (
        <button type="button" className="dt--notification__action" onClick={onAction}>
          {actionLabel}
        </button>
      )}
      {onClose && (
        <button type="button" className="dt--notification__close" aria-label="Close notification" onClick={onClose}>
          <X size={20} aria-hidden />
        </button>
      )}
    </div>
  );
}
