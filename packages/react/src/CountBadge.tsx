import { cx } from './util';

// CMP-067 Count badge

export interface CountBadgeProps {
  count: number;
  /** What the count counts, such as "open alerts". Read after the number. */
  label?: string;
  /** Neutral for any count. Alert for a count that needs action now. */
  kind?: 'neutral' | 'alert';
  /** Higher counts are shown as this number with a plus sign. */
  max?: number;
  /** Shows a count of 0, which is hidden otherwise. */
  showZero?: boolean;
  /** Hides the badge from assistive technology, for a control whose name already has the count. */
  decorative?: boolean;
}

/** The count as it is read, such as "1,204 open alerts". Always the exact number. */
export const countText = (count: number, label?: string) => `${count.toLocaleString('en-GB')}${label ? ` ${label}` : ''}`;

export function CountBadge({ count, label, kind = 'neutral', max = 99, showZero = false, decorative = false }: CountBadgeProps) {
  if (count <= 0 && !showZero) return null;
  return (
    <span className={cx('dt--count-badge', `dt--count-badge--${kind}`)} aria-hidden={decorative || undefined}>
      <span aria-hidden>{count > max ? `${max.toLocaleString('en-GB')}+` : count.toLocaleString('en-GB')}</span>
      {!decorative && <span className="dt--visually-hidden">{countText(count, label)}</span>}
    </span>
  );
}
