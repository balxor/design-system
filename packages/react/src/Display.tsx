import type { ReactNode } from 'react';
import { CircleArrowDown, CircleCheck, CircleX, Diamond, Info, OctagonAlert, TriangleAlert, X } from '@dtrust/icons';
import { cx } from './util';

// CMP-018 Tag: categories and filter values only. Status uses StatusIndicator (QA-003 DQ-23).

export type TagColor = 'gray' | 'cool-gray' | 'warm-gray' | 'red' | 'magenta' | 'purple' | 'blue' | 'cyan' | 'teal' | 'green';

export interface TagProps {
  color?: TagColor;
  size?: 'md' | 'lg';
  children: string;
  /** Makes the tag dismissible. The button is named "Remove filter: <label>". */
  onDismiss?: () => void;
}

export function Tag({ color = 'gray', size = 'md', children, onDismiss }: TagProps) {
  const cls = cx('dt--tag', `dt--tag--${color}`, `dt--tag--${size}`);
  if (!onDismiss) return <span className={cls}>{children}</span>;
  return (
    <span className={cx(cls, 'dt--tag--dismissible')}>
      <span className="dt--tag__label">{children}</span>
      <button
        type="button"
        className="dt--tag__close"
        aria-label={`Remove filter: ${children}`}
        onClick={onDismiss}
        onKeyDown={(e) => {
          if (e.key === 'Delete' || e.key === 'Backspace') onDismiss();
        }}
      >
        <X size={16} aria-hidden />
      </button>
    </span>
  );
}

// CMP-027 Status indicator

export type StatusKind = 'error' | 'warning' | 'success' | 'info' | 'neutral';

const STATUS_ICON = { error: CircleX, warning: TriangleAlert, success: CircleCheck, info: Info } as const;

export interface StatusIndicatorProps {
  kind: StatusKind;
  /** The status in words. The color and the icon repeat it; they never carry it alone (QA-001). */
  children: string;
}

export function StatusIndicator({ kind, children }: StatusIndicatorProps) {
  const Icon = kind === 'neutral' ? null : STATUS_ICON[kind];
  return (
    <span className={cx('dt--status', `dt--status--${kind}`)}>
      {Icon ? <Icon size={16} aria-hidden className="dt--status__icon" /> : <span className="dt--status__dot" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}

// CMP-027 Status indicator, severity variant: four levels, each with its own shape and color (GOV-004 DEC-037)

export type SeverityLevel = 'critical' | 'high' | 'medium' | 'low';

const SEVERITY = {
  critical: { icon: OctagonAlert, label: 'Critical' },
  high: { icon: TriangleAlert, label: 'High' },
  medium: { icon: Diamond, label: 'Medium' },
  low: { icon: CircleArrowDown, label: 'Low' },
} as const;

export interface SeverityIndicatorProps {
  level: SeverityLevel;
  /** Replaces the default label, for example "Critical severity". The label always names the level. */
  children?: string;
}

export function SeverityIndicator({ level, children }: SeverityIndicatorProps) {
  const { icon: Icon, label } = SEVERITY[level];
  return (
    <span className={cx('dt--status', `dt--severity--${level}`)}>
      <Icon size={16} aria-hidden className="dt--status__icon" />
      <span>{children ?? label}</span>
    </span>
  );
}

// CMP-019 Tile, base variant

export interface TileProps {
  title?: ReactNode;
  /** Heading level of the title, so the page keeps its outline (QA-001). */
  headingLevel?: 2 | 3 | 4;
  children: ReactNode;
  className?: string;
  'aria-busy'?: boolean;
}

export function Tile({ title, headingLevel = 3, children, className, ...rest }: TileProps) {
  const H = `h${headingLevel}` as const;
  return (
    <section className={cx('dt--tile', className)} aria-busy={rest['aria-busy'] || undefined}>
      {title && <H className="dt--tile__title">{title}</H>}
      {children}
    </section>
  );
}

/**
 * A key figure inside a tile, with its label (FND-005 figure tokens).
 * Leave out `value` when the figure cannot be shown; the tile then says so in body text.
 */
export function KeyFigure({ label, value, loading = false, unavailableText = 'Not available' }: { label: string; value?: ReactNode; loading?: boolean; unavailableText?: string }) {
  return (
    <div className="dt--key-figure">
      <div className="dt--key-figure__label">{label}</div>
      {loading ? (
        <div className="dt--key-figure__value">
          <span className="dt--skeleton dt--skeleton--figure" aria-hidden="true" />
        </div>
      ) : value === undefined ? (
        <div className="dt--key-figure__unavailable">{unavailableText}</div>
      ) : (
        <div className="dt--key-figure__value">{value}</div>
      )}
    </div>
  );
}
