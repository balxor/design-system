import type { ReactNode } from 'react';
import { CircleCheck, CircleX } from '@balxor/icons';
import { cx, useDtId } from './util';

// CMP-016 Loading indicators

export interface InlineLoadingProps {
  status?: 'active' | 'finished' | 'error';
  /** Names what is loading, such as "Loading invoices" (DOC-004). */
  description: string;
}

export function InlineLoading({ status = 'active', description }: InlineLoadingProps) {
  return (
    <span className={cx('dt--inline-loading', `dt--inline-loading--${status}`)} role="status">
      {status === 'active' && <span className="dt--spinner dt--spinner--sm" aria-hidden="true" />}
      {status === 'finished' && <CircleCheck size={16} aria-hidden className="dt--inline-loading__success" />}
      {status === 'error' && <CircleX size={16} aria-hidden className="dt--inline-loading__error" />}
      <span className="dt--inline-loading__text">{description}</span>
    </span>
  );
}

export interface LoadingProps {
  /** Names what is loading, such as "Loading invoices" (DOC-004). */
  description: string;
  size?: 'sm' | 'lg';
  /** Covers the nearest positioned parent (`region`) or the whole page (`page`) while the content stays in place. */
  cover?: 'region' | 'page';
}

/** A wait for a region or a page. The first load of a view uses a skeleton instead (PAT-004). */
export function Loading({ description, size = 'lg', cover }: LoadingProps) {
  return (
    <div className={cx('dt--loading', cover && `dt--loading--${cover}`)} role="status">
      <span className={cx('dt--spinner', `dt--spinner--${size}`)} aria-hidden="true" />
      <span className="dt--loading__text">{description}</span>
    </div>
  );
}

export interface ProgressBarProps {
  label: string;
  /** Leave out for an indeterminate bar. */
  value?: number;
  max?: number;
  /** Status text, such as the step and the expected time left (PAT-004). */
  helperText?: ReactNode;
  status?: 'active' | 'error';
}

export function ProgressBar({ label, value, max = 100, helperText, status = 'active' }: ProgressBarProps) {
  const labelId = useDtId('progress-label');
  const helperId = useDtId('progress-helper');
  const determinate = value !== undefined;
  const percent = determinate ? Math.min(100, Math.max(0, (value / max) * 100)) : undefined;
  return (
    <div className={cx('dt--progress', `dt--progress--${status}`)}>
      <div className="dt--progress__label" id={labelId}>
        {label}
      </div>
      <div
        className={cx('dt--progress__track', !determinate && 'dt--progress__track--indeterminate')}
        role="progressbar"
        aria-labelledby={labelId}
        aria-describedby={helperText ? helperId : undefined}
        aria-valuemin={determinate ? 0 : undefined}
        aria-valuemax={determinate ? max : undefined}
        aria-valuenow={determinate ? value : undefined}
      >
        <div className="dt--progress__bar" style={percent !== undefined ? { inlineSize: `${percent}%` } : undefined} />
      </div>
      {helperText && (
        <div className="dt--progress__helper" id={helperId}>
          {helperText}
        </div>
      )}
    </div>
  );
}

export interface SkeletonTextProps {
  lines?: number;
  heading?: boolean;
}

/** Placeholder shapes for the first load of a view. Hidden from assistive technology; the region reports `aria-busy`. */
export function SkeletonText({ lines = 1, heading = false }: SkeletonTextProps) {
  return (
    <span className="dt--skeleton-group" aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} className={cx('dt--skeleton', heading && 'dt--skeleton--heading')} />
      ))}
    </span>
  );
}
