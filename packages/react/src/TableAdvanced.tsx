import { Fragment, useEffect, useMemo, useState, type ComponentType, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronRight, Columns3 } from '@dtrust/icons';
import { Button } from './Button';
import { Search } from './Fields';
import { SkeletonText } from './Loading';
import { Pagination } from './Navigation';
import { Popover } from './Overlay';
import { Checkbox, CheckboxGroup } from './Selection';
import { sortRows, type DataTableHeader, type DataTableProps, type Direction } from './DataTable';
import { cx, useDtId } from './util';

// CMP-017 Data table, advanced variants: selectable with batch actions, expandable, filterable, column settings,
// pagination and a sticky header. The default and sortable table stays in DataTable.tsx.

export interface BatchAction {
  label: string;
  icon?: ComponentType<{ size?: number; 'aria-hidden'?: boolean }>;
  onClick: (ids: string[]) => void;
}

export interface DataTableAdvancedHeader<Row> extends DataTableHeader<Row> {
  /** The column cannot be hidden in the column settings. */
  required?: boolean;
  /** Hidden until the user shows it in the column settings. */
  hiddenByDefault?: boolean;
}

export interface DataTableAdvancedProps<Row extends { id: string }> extends Omit<DataTableProps<Row>, 'headers'> {
  headers: DataTableAdvancedHeader<Row>[];
  /** Plural noun for the rows, such as "alerts". */
  itemName?: string;
  /** Adds a checkbox to each row. Batch actions appear once a row is selected. */
  batchActions?: BatchAction[];
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  /** Content of the expanded row, such as details of an alert. */
  renderExpanded?: (row: Row) => ReactNode;
  /** Adds a search field that filters the rows. */
  searchLabel?: string;
  /** Text matched by the search. Defaults to the values of all columns. */
  searchText?: (row: Row) => string;
  /** Adds the column settings. */
  columnSettings?: boolean;
  /** Adds pagination with these page sizes; the first is the default. */
  pageSizes?: number[];
  /** Keeps the header visible while the rows scroll inside this height, such as "24rem". */
  scrollHeight?: string;
}

export function DataTableAdvanced<Row extends { id: string }>({
  title,
  description,
  headers,
  rows,
  size = 'md',
  toolbar,
  loading = false,
  emptyState,
  initialSort,
  itemName = 'rows',
  batchActions,
  selectedIds,
  onSelectionChange,
  renderExpanded,
  searchLabel,
  searchText,
  columnSettings = false,
  pageSizes,
  scrollHeight,
}: DataTableAdvancedProps<Row>) {
  const id = useDtId('table');
  const [sort, setSort] = useState<{ key: string; direction: Direction }>(initialSort ?? { key: '', direction: 'none' });
  const [announcement, setAnnouncement] = useState('');
  const [innerSelected, setInnerSelected] = useState<string[]>([]);
  const selected = selectedIds ?? innerSelected;
  const setSelected = (ids: string[]) => {
    if (selectedIds === undefined) setInnerSelected(ids);
    onSelectionChange?.(ids);
  };
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState('');
  const [hidden, setHidden] = useState<Set<string>>(() => new Set(headers.filter((h) => h.hiddenByDefault && !h.required).map((h) => h.key)));
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizes?.[0] ?? Number.POSITIVE_INFINITY);

  const columns = headers.filter((h) => !hidden.has(h.key));
  const selectable = !!batchActions?.length;
  const textOf = (r: Row) => (searchText ? searchText(r) : headers.map((h) => String(r[h.key] ?? '')).join(' '));
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? rows.filter((r) => textOf(r).toLowerCase().includes(q)) : rows;
  }, [rows, query]); // eslint-disable-line react-hooks/exhaustive-deps
  const sorted = useMemo(() => sortRows(filtered, headers, sort), [filtered, headers, sort]);
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, pages);
  const shown = pageSizes ? sorted.slice((current - 1) * pageSize, current * pageSize) : sorted;

  useEffect(() => setPage(1), [query]);
  // Rows that disappear from the data are no longer selected.
  useEffect(() => {
    const ids = new Set(rows.map((r) => r.id));
    if (selected.some((s) => !ids.has(s))) setSelected(selected.filter((s) => ids.has(s)));
  }, [rows]); // eslint-disable-line react-hooks/exhaustive-deps

  const visibleIds = sorted.map((r) => r.id);
  const selectedVisible = visibleIds.filter((v) => selected.includes(v));
  const allSelected = visibleIds.length > 0 && selectedVisible.length === visibleIds.length;
  const select = (ids: string[], message: string) => {
    setSelected(ids);
    setAnnouncement(message);
  };
  const toggleRow = (row: Row) =>
    select(selected.includes(row.id) ? selected.filter((s) => s !== row.id) : [...selected, row.id], `${selected.includes(row.id) ? selected.length - 1 : selected.length + 1} ${itemName} selected`);
  const toggleAll = () =>
    allSelected
      ? select(
          selected.filter((s) => !visibleIds.includes(s)),
          `0 ${itemName} selected`,
        )
      : select([...new Set([...selected, ...visibleIds])], `${new Set([...selected, ...visibleIds]).size} ${itemName} selected`);

  const toggleSort = (h: DataTableHeader<Row>) => {
    const next: Direction = sort.key !== h.key || sort.direction === 'none' ? 'ascending' : sort.direction === 'ascending' ? 'descending' : 'none';
    setSort({ key: h.key, direction: next });
    setAnnouncement(next === 'none' ? `${h.header}: not sorted` : `Sorted by ${h.header}, ${next}`);
  };
  const toggleExpanded = (row: Row) =>
    setExpanded((e) => {
      const n = new Set(e);
      if (n.has(row.id)) n.delete(row.id);
      else n.add(row.id);
      return n;
    });

  const empty = !loading && shown.length === 0;
  const colCount = columns.length + (selectable ? 1 : 0) + (renderExpanded ? 1 : 0);
  const batchOpen = selectable && selected.length > 0;

  return (
    <section className={cx('dt--data-table', `dt--data-table--${size}`, scrollHeight && 'dt--data-table--sticky')} aria-labelledby={`${id}-title`}>
      <div className="dt--data-table__header">
        <h2 className="dt--data-table__title" id={`${id}-title`}>
          {title}
        </h2>
        {description && (
          <p className="dt--data-table__description" id={`${id}-desc`}>
            {description}
          </p>
        )}
      </div>
      {batchOpen ? (
        <div className="dt--table-batch" role="region" aria-label="Batch actions">
          <span className="dt--table-batch__count">
            {selected.length} {itemName} selected
          </span>
          <div className="dt--table-batch__actions">
            {batchActions!.map((a) => {
              const Icon = a.icon;
              return (
                <button key={a.label} type="button" className="dt--table-batch__action" onClick={() => a.onClick(selected)}>
                  {a.label}
                  {Icon && <Icon size={16} aria-hidden />}
                </button>
              );
            })}
            <button type="button" className="dt--table-batch__action dt--table-batch__cancel" onClick={() => select([], `0 ${itemName} selected`)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        (toolbar || searchLabel || columnSettings) && (
          <div className="dt--data-table__toolbar dt--table-toolbar">
            {searchLabel && (
              <Search
                label={searchLabel}
                placeholder={searchLabel}
                value={query}
                onChange={(v) => {
                  setQuery(v);
                  setAnnouncement('');
                }}
                size={size}
                className="dt--table-toolbar__search"
              />
            )}
            {toolbar}
            {columnSettings && (
              <Popover label="Columns" icon={Columns3} align="end" size={size}>
                <CheckboxGroup legend="Show columns">
                  {headers.map((h) => (
                    <Checkbox
                      key={h.key}
                      label={h.header}
                      checked={!hidden.has(h.key)}
                      disabled={h.required}
                      onChange={() =>
                        setHidden((x) => {
                          const n = new Set(x);
                          if (n.has(h.key)) n.delete(h.key);
                          else n.add(h.key);
                          return n;
                        })
                      }
                    />
                  ))}
                </CheckboxGroup>
              </Popover>
            )}
          </div>
        )
      )}
      <div
        className="dt--data-table__content"
        style={scrollHeight ? { maxBlockSize: scrollHeight } : undefined}
        tabIndex={scrollHeight ? 0 : undefined}
        role={scrollHeight ? 'region' : undefined}
        aria-labelledby={scrollHeight ? `${id}-title` : undefined}
      >
        <table className="dt--table" aria-labelledby={`${id}-title`} aria-describedby={description ? `${id}-desc` : undefined} aria-busy={loading || undefined}>
          <thead>
            <tr>
              {renderExpanded && (
                <th scope="col" className="dt--table__control">
                  <span className="dt--visually-hidden">Details</span>
                </th>
              )}
              {selectable && (
                <th scope="col" className="dt--table__control">
                  <Checkbox
                    label={<span className="dt--visually-hidden">{`Select all ${visibleIds.length} ${itemName}`}</span>}
                    checked={allSelected}
                    indeterminate={selectedVisible.length > 0 && !allSelected}
                    disabled={loading || visibleIds.length === 0}
                    onChange={toggleAll}
                  />
                </th>
              )}
              {columns.map((h) => {
                const direction: Direction = sort.key === h.key ? sort.direction : 'none';
                const Icon = direction === 'ascending' ? ArrowUp : direction === 'descending' ? ArrowDown : ArrowUpDown;
                return (
                  <th key={h.key} scope="col" aria-sort={h.sortable && direction !== 'none' ? direction : undefined} className={cx(h.align === 'end' && 'dt--table__cell--end')}>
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
                  <td colSpan={colCount}>
                    <SkeletonText />
                  </td>
                </tr>
              ))}
            {!loading &&
              shown.map((row) => {
                const isSelected = selected.includes(row.id);
                const isOpen = expanded.has(row.id);
                const first = String(row[columns[0]?.key] ?? row.id);
                return (
                  <Fragment key={row.id}>
                    <tr className={cx(isSelected && 'dt--table__row--selected', isOpen && 'dt--table__row--expanded')} aria-selected={selectable ? isSelected : undefined}>
                      {renderExpanded && (
                        <td className="dt--table__control">
                          <Button
                            kind="ghost"
                            size="sm"
                            icon={ChevronRight}
                            hideLabel
                            className={cx('dt--table__expand', isOpen && 'dt--table__expand--open')}
                            aria-expanded={isOpen}
                            aria-controls={`${id}-${row.id}-detail`}
                            onClick={() => toggleExpanded(row)}
                          >
                            {`${isOpen ? 'Hide' : 'Show'} details of ${first}`}
                          </Button>
                        </td>
                      )}
                      {selectable && (
                        <td className="dt--table__control">
                          <Checkbox label={<span className="dt--visually-hidden">{`Select ${first}`}</span>} checked={isSelected} onChange={() => toggleRow(row)} />
                        </td>
                      )}
                      {columns.map((h) => (
                        <td key={h.key} className={cx(h.align === 'end' && 'dt--table__cell--end')}>
                          {h.render ? h.render(row) : String(row[h.key] ?? '')}
                        </td>
                      ))}
                    </tr>
                    {renderExpanded && isOpen && (
                      <tr className="dt--table__detail" id={`${id}-${row.id}-detail`}>
                        <td colSpan={colCount}>{renderExpanded(row)}</td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            {empty && (
              <tr>
                <td colSpan={colCount} className="dt--table__empty">
                  {query && rows.length > 0 ? `No ${itemName} match "${query}".` : emptyState}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {pageSizes && !loading && sorted.length > 0 && (
        <Pagination
          totalItems={sorted.length}
          page={current}
          pageSize={pageSize}
          pageSizes={pageSizes}
          itemName={itemName}
          size={size}
          onChange={(p, s) => {
            setPage(p);
            setPageSize(s);
          }}
        />
      )}
      <div className="dt--visually-hidden" role="status">
        {loading ? `Loading ${title.toLowerCase()}` : query && !announcement ? `${sorted.length} ${itemName} match` : announcement}
      </div>
    </section>
  );
}
