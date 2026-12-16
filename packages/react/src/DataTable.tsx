import { useMemo, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from '@dtrust/icons';
import { cx, useDtId, type ControlSize } from './util';
import { SkeletonText } from './Loading';

// CMP-017 Data table: default and sortable

export interface DataTableHeader<Row> {
  key: keyof Row & string;
  header: string;
  sortable?: boolean;
  /** Numbers are right-aligned (CMP-017 content rules). */
  align?: 'start' | 'end';
  render?: (row: Row) => ReactNode;
  /** Value used for sorting when it differs from the shown value. */
  sortValue?: (row: Row) => string | number;
}

export interface DataTableProps<Row extends { id: string }> {
  title: string;
  description?: ReactNode;
  headers: DataTableHeader<Row>[];
  rows: Row[];
  size?: ControlSize;
  /** Content above the table, such as search and the view selector. */
  toolbar?: ReactNode;
  /** Shows skeleton rows and marks the table busy. */
  loading?: boolean;
  /** Shown in place of the rows when there are none (PAT-004). */
  emptyState?: ReactNode;
  initialSort?: { key: keyof Row & string; direction: 'ascending' | 'descending' };
}

export type Direction = 'ascending' | 'descending' | 'none';

/** Sorts rows by one column. Shared with the advanced data table variants. */
export function sortRows<Row>(rows: Row[], headers: DataTableHeader<Row & { id: string }>[] | DataTableHeader<Row>[], sort: { key: string; direction: Direction }): Row[] {
  const h = (headers as DataTableHeader<Row>[]).find((x) => x.key === sort.key);
  if (!h || sort.direction === 'none') return rows;
  const value = (r: Row) => (h.sortValue ? h.sortValue(r) : String(r[h.key] ?? ''));
  const out = [...rows].sort((a, b) => {
    const va = value(a);
    const vb = value(b);
    return typeof va === 'number' && typeof vb === 'number' ? va - vb : String(va).localeCompare(String(vb));
  });
  return sort.direction === 'descending' ? out.reverse() : out;
}

export function DataTable<Row extends { id: string }>({
  title,
  description,
  headers,
  rows,
  size = 'md',
  toolbar,
  loading = false,
  emptyState,
  initialSort,
}: DataTableProps<Row>) {
  const titleId = useDtId('table-title');
  const descId = useDtId('table-desc');
  const [sort, setSort] = useState<{ key: string; direction: Direction }>(initialSort ?? { key: '', direction: 'none' });
  const [announcement, setAnnouncement] = useState('');

  const sorted = useMemo(() => sortRows(rows, headers, sort), [rows, headers, sort]);

  const toggleSort = (h: DataTableHeader<Row>) => {
    const next: Direction = sort.key !== h.key || sort.direction === 'none' ? 'ascending' : sort.direction === 'ascending' ? 'descending' : 'none';
    setSort({ key: h.key, direction: next });
    setAnnouncement(next === 'none' ? `${h.header}: not sorted` : `Sorted by ${h.header}, ${next}`);
  };

  const empty = !loading && rows.length === 0;

  return (
    <section className={cx('dt--data-table', `dt--data-table--${size}`)} aria-labelledby={titleId}>
      <div className="dt--data-table__header">
        <h2 className="dt--data-table__title" id={titleId}>
          {title}
        </h2>
        {description && (
          <p className="dt--data-table__description" id={descId}>
            {description}
          </p>
        )}
      </div>
      {toolbar && <div className="dt--data-table__toolbar">{toolbar}</div>}
      <div className="dt--data-table__content">
        <table className="dt--table" aria-labelledby={titleId} aria-describedby={description ? descId : undefined} aria-busy={loading || undefined}>
          <thead>
            <tr>
              {headers.map((h) => {
                const direction: Direction = sort.key === h.key ? sort.direction : 'none';
                const Icon = direction === 'ascending' ? ArrowUp : direction === 'descending' ? ArrowDown : ArrowUpDown;
                return (
                  <th
                    key={h.key}
                    scope="col"
                    aria-sort={h.sortable && direction !== 'none' ? direction : undefined}
                    className={cx(h.align === 'end' && 'dt--table__cell--end')}
                  >
                    {h.sortable ? (
                      <button type="button" className="dt--table__sort" onClick={() => toggleSort(h)} disabled={loading || empty}>
                        <span>{h.header}</span>
                        <Icon size={16} aria-hidden className={cx('dt--table__sort-icon', direction !== 'none' && 'dt--table__sort-icon--active')} />
                      </button>
                    ) : (
                      h.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading &&
              Array.from({ length: 5 }, (_, i) => (
                <tr key={`skeleton-${i}`} className="dt--table__row--skeleton">
                  {headers.map((h) => (
                    <td key={h.key}>
                      <SkeletonText />
                    </td>
                  ))}
                </tr>
              ))}
            {!loading &&
              sorted.map((row) => (
                <tr key={row.id}>
                  {headers.map((h) => (
                    <td key={h.key} className={cx(h.align === 'end' && 'dt--table__cell--end')}>
                      {h.render ? h.render(row) : String(row[h.key] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            {empty && (
              <tr>
                <td colSpan={headers.length} className="dt--table__empty">
                  {emptyState}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="dt--visually-hidden" role="status">
        {loading ? `Loading ${title.toLowerCase()}` : announcement}
      </div>
    </section>
  );
}
