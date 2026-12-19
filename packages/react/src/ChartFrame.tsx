import type { ReactNode } from 'react';
import { Button } from './Button';
import { SkeletonText } from './Loading';
import { cx } from './util';

// CMP-036 Chart: the parts that every chart has (FND-008): title, summary, table view, loading state and legend.

interface ChartFrameProps {
  id: string;
  title: string;
  titleHidden?: boolean;
  subtitle?: string;
  summary: string;
  headingLevel: 2 | 3 | 4;
  loading: boolean;
  asTable: boolean;
  onTableChange: (asTable: boolean) => void;
  /** The data as a table. */
  table: ReactNode;
  legend?: ReactNode;
  className?: string;
  /** The plot. */
  children: ReactNode;
}

export function ChartFrame({ id, title, titleHidden = false, subtitle, summary, headingLevel, loading, asTable, onTableChange, table, legend, className, children }: ChartFrameProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <figure className={cx('dt--chart', className)} aria-labelledby={`${id}-title`} aria-busy={loading || undefined}>
      <div className="dt--chart__header">
        <div>
          {titleHidden ? (
            <span id={`${id}-title`} className="dt--visually-hidden">
              {title}
            </span>
          ) : (
            <Heading id={`${id}-title`} className="dt--chart__title">
              {title}
            </Heading>
          )}
          {subtitle && <p className="dt--chart__subtitle">{subtitle}</p>}
        </div>
        <Button kind="ghost" size="sm" aria-pressed={asTable} onClick={() => onTableChange(!asTable)} disabled={loading}>
          {asTable ? 'View as chart' : 'View as table'}
        </Button>
      </div>
      <p id={`${id}-summary`} className="dt--visually-hidden">
        {summary}
      </p>
      {loading ? <SkeletonText lines={4} /> : asTable ? table : children}
      {!loading && !asTable && legend}
    </figure>
  );
}
