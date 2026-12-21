import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronRight, Columns3Cog, Star } from '@balxor/icons';
import { Button } from './Button';
import { Search } from './Fields';
import { SkeletonText } from './Loading';
import { Pagination } from './Navigation';
import { Popover } from './Overlay';
import { Checkbox, CheckboxGroup } from './Selection';
import { ColumnSettings, EditableCell, MAX_WIDTH, MIN_WIDTH, ResizeHandle, Spacer, type CellEditor, type DataTableColumnLayout } from './TableParts';
import { sortRows, type DataTableHeader, type DataTableProps, type Direction } from './DataTable';
import { cx, useDtId } from './util';

// CMP-017 Data table, advanced variants: selectable with batch actions, expandable, filterable, column settings,
// pagination, a sticky header, resizable, reorderable and pinned columns, virtual rows, grouped and nested rows, and
// editing in cells. The default and sortable table stays in DataTable.tsx.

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
  /** Width in pixels when columns can be resized or pinned. Defaults to 160. */
  width?: number;
  /** Keeps the column in view at the start of the table while the other columns scroll sideways. */
  pinned?: boolean;
  /** Lets the user change the value in the cell. The table calls onCellEdit, and the product updates the row. */
  edit?: CellEditor<Row>;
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
  /** Adds a handle to each column header that changes the column width. */
  resizableColumns?: boolean;
  /** Lets the user change the order of the columns in the column settings. */
  reorderColumns?: boolean;
  /** Lets the user pin columns in the column settings. */
  pinColumns?: boolean;
  /** The arrangement to start with, such as the one of a saved view (PAT-002). */
  initialLayout?: DataTableColumnLayout[];
  /** Called when the user changes the order, width, pinning or visibility of a column. */
  onLayoutChange?: (layout: DataTableColumnLayout[]) => void;
  /** Draws only the rows in view, for thousands of rows of one height. Needs scrollHeight. Not used with renderExpanded or pageSizes. */
  virtual?: boolean;
  /** Puts rows with the same value of this column under one heading that can be collapsed. Not used with pageSizes. */
  groupBy?: keyof Row & string;
  /** Returns the rows below a row, such as the interfaces of a device. */
  getSubRows?: (row: Row) => Row[] | undefined;
  /** Called when the user saves a cell that has `edit`. */
  onCellEdit?: (row: Row, key: keyof Row & string, value: string) => void;
  /** Adds a star button to each row that pins the row, such as an alert the user follows. */
  pinRows?: boolean;
  /** The pinned rows, when the product keeps them, such as in a saved view (PAT-002). */
  pinnedRowIds?: string[];
  /** The pinned rows to start with, when the table keeps them. */
  defaultPinnedRowIds?: string[];
  /** Called with the ids of the pinned rows when the user pins or unpins a row. */
  onPinChange?: (ids: string[]) => void;
  /** Shows pinned rows first, at each level and in each group, in the sort order. */
  pinnedRowsFirst?: boolean;
  /** Name of the pin button of a row, for other languages. Defaults to "Pin " and the name of the row. */
  pinLabel?: (rowName: string) => string;
}

type Node<Row> = { row: Row; children: Node<Row>[] };
type Item<Row> = { kind: 'group'; value: string; count: number; open: boolean } | { kind: 'row'; row: Row; level: number; children: number; open: boolean };

const DEFAULT_WIDTH = 160;
const CONTROL_WIDTH = 48; // control-size-lg
const ROW_HEIGHT = { sm: 32, md: 40, lg: 48 };
const OVERSCAN = 8;

const layoutOf = <Row,>(h: DataTableAdvancedHeader<Row>): DataTableColumnLayout => ({ key: h.key, hidden: !!h.hiddenByDefault && !h.required, pinned: h.pinned, width: h.width });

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
  resizableColumns = false,
  reorderColumns = false,
  pinColumns = false,
  initialLayout,
  onLayoutChange,
  virtual = false,
  groupBy,
  getSubRows,
  onCellEdit,
  pinRows = false,
  pinnedRowIds,
  defaultPinnedRowIds,
  onPinChange,
  pinnedRowsFirst = false,
  pinLabel = (rowName) => `Pin ${rowName}`,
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
  const [innerPinned, setInnerPinned] = useState<string[]>(defaultPinnedRowIds ?? []);
  const pinnedRows = pinnedRowIds ?? innerPinned;
  const pinnedSet = useMemo(() => new Set(pinnedRows), [pinnedRows]);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState('');
  const [stored, setStored] = useState<DataTableColumnLayout[]>(() => initialLayout ?? headers.map(layoutOf));
  const [closedGroups, setClosedGroups] = useState<Set<string>>(new Set());
  const [openRows, setOpenRows] = useState<Set<string>>(new Set());
  const [editing, setEditing] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizes?.[0] ?? Number.POSITIVE_INFINITY);

  // The stored arrangement, without columns that are gone and with columns that are new. Pinned columns come first.
  const layout = useMemo(() => {
    const known = stored.filter((l) => headers.some((h) => h.key === l.key));
    const all = [...known, ...headers.filter((h) => !known.some((l) => l.key === h.key)).map(layoutOf)];
    return [...all.filter((l) => l.pinned), ...all.filter((l) => !l.pinned)];
  }, [stored, headers]);
  const arrange = (next: DataTableColumnLayout[], message?: string) => {
    setStored(next);
    onLayoutChange?.(next);
    if (message) setAnnouncement(message);
  };
  const headerOf = (key: string) => headers.find((h) => h.key === key)!;
  const shownLayout = layout.filter((l) => !l.hidden || headerOf(l.key).required);
  const columns = shownLayout.map((l) => headerOf(l.key));
  const hasPinned = shownLayout.some((l) => l.pinned);
  const isVirtual = virtual && !!scrollHeight && !renderExpanded && !pageSizes;
  // Widths are fixed when the user can change them or when the position of a pinned column depends on them.
  const fixed = resizableColumns || pinColumns || hasPinned || isVirtual;
  const widthOf = (l: DataTableColumnLayout) => l.width ?? headerOf(l.key).width ?? DEFAULT_WIDTH;
  const selectable = !!batchActions?.length;
  const textOf = (r: Row) => (searchText ? searchText(r) : headers.map((h) => String(r[h.key] ?? '')).join(' '));
  const searching = query.trim() !== '';
  // Pinned rows move ahead of the others and keep the sort order among themselves.
  const firstPinned = (list: Row[]) => (pinnedRowsFirst ? [...list.filter((r) => pinnedSet.has(r.id)), ...list.filter((r) => !pinnedSet.has(r.id))] : list);
  // Rows that match the search, or have a match below them, sorted within each level.
  const sorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const build = (list: Row[], all: boolean): Node<Row>[] =>
      firstPinned(sortRows(list, headers, sort)).flatMap((row) => {
        const match = all || textOf(row).toLowerCase().includes(q);
        const children = build(getSubRows?.(row) ?? [], match);
        return match || children.length ? [{ row, children }] : [];
      });
    return build(rows, q === '');
  }, [rows, query, headers, sort, pinnedRowsFirst && pinnedSet]); // eslint-disable-line react-hooks/exhaustive-deps
  const paged = !!pageSizes && !groupBy;
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, pages);
  const items = useMemo(() => {
    const out: Item<Row>[] = [];
    const add = (nodes: Node<Row>[], level: number) => {
      for (const { row, children } of nodes) {
        const open = children.length > 0 && (openRows.has(row.id) || searching);
        out.push({ kind: 'row', row, level, children: children.length, open });
        if (open) add(children, level + 1);
      }
    };
    if (!groupBy) {
      add(paged ? sorted.slice((current - 1) * pageSize, current * pageSize) : sorted, 1);
      return out;
    }
    const groups = new Map<string, Node<Row>[]>();
    for (const n of sorted) {
      const value = String(n.row[groupBy] ?? '');
      if (!groups.has(value)) groups.set(value, []);
      groups.get(value)!.push(n);
    }
    const direction = sort.key === groupBy && sort.direction !== 'none' ? sort.direction : 'ascending';
    for (const first of sortRows([...groups.values()].map((g) => g[0].row), headers, { key: groupBy, direction })) {
      const value = String(first[groupBy] ?? '');
      const open = !closedGroups.has(value);
      out.push({ kind: 'group', value, count: groups.get(value)!.length, open });
      if (open) add(groups.get(value)!, 1);
    }
    return out;
  }, [sorted, groupBy, paged, current, pageSize, openRows, closedGroups, searching, headers, sort]);

  useEffect(() => setPage(1), [query]);
  // Rows that disappear from the data are no longer selected.
  useEffect(() => {
    const ids = new Set<string>();
    const collect = (list: Row[]) =>
      list.forEach((r) => {
        ids.add(r.id);
        collect(getSubRows?.(r) ?? []);
      });
    collect(rows);
    if (selected.some((s) => !ids.has(s))) setSelected(selected.filter((s) => ids.has(s)));
  }, [rows]); // eslint-disable-line react-hooks/exhaustive-deps

  const visibleIds = useMemo(() => {
    const ids: string[] = [];
    const collect = (nodes: Node<Row>[]) =>
      nodes.forEach((n) => {
        ids.push(n.row.id);
        collect(n.children);
      });
    collect(sorted);
    return ids;
  }, [sorted]);
  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const selectedVisible = visibleIds.filter((v) => selectedSet.has(v));
  const allSelected = visibleIds.length > 0 && selectedVisible.length === visibleIds.length;
  const select = (ids: string[], message: string) => {
    setSelected(ids);
    setAnnouncement(message);
  };
  const toggleRow = (row: Row) =>
    select(selected.includes(row.id) ? selected.filter((s) => s !== row.id) : [...selected, row.id], `${selected.includes(row.id) ? selected.length - 1 : selected.length + 1} ${itemName} selected`);
  const toggleAll = () => {
    const visible = new Set(visibleIds);
    const next = allSelected ? selected.filter((s) => !visible.has(s)) : [...new Set([...selected, ...visibleIds])];
    select(next, `${next.length} ${itemName} selected`);
  };

  const togglePin = (row: Row, name: string) => {
    const pinned = pinnedSet.has(row.id);
    const next = pinned ? pinnedRows.filter((p) => p !== row.id) : [...pinnedRows, row.id];
    if (pinnedRowIds === undefined) setInnerPinned(next);
    onPinChange?.(next);
    setAnnouncement(`${name} ${pinned ? 'unpinned' : 'pinned'}`);
  };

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

  const toggleIn = (set: typeof setOpenRows, key: string) =>
    set((x) => {
      const n = new Set(x);
      if (n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });

  // Virtual rows: only the rows near the visible part are in the document, and the row that holds focus.
  const scroller = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewHeight, setViewHeight] = useState(480);
  const [rowHeight, setRowHeight] = useState(ROW_HEIGHT[size]);
  const [focusedRow, setFocusedRow] = useState<number | null>(null);
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!isVirtual || !el) return;
    if (el.clientHeight) setViewHeight(el.clientHeight);
    const measured = el.querySelector<HTMLElement>('tr[data-row]')?.getBoundingClientRect().height;
    if (measured && editing === null && Math.abs(measured - rowHeight) > 0.1) setRowHeight(measured);
  });
  useEffect(() => {
    if (isVirtual && scroller.current) scroller.current.scrollTop = 0;
    setScrollTop(0);
  }, [query, sort, isVirtual]);
  const drawn = useMemo(() => {
    if (!isVirtual) return items.map((_, i) => i);
    const from = Math.max(0, Math.min(Math.floor(scrollTop / rowHeight), items.length - 1) - OVERSCAN);
    const to = Math.min(items.length, Math.ceil((scrollTop + viewHeight) / rowHeight) + OVERSCAN);
    const list = Array.from({ length: Math.max(0, to - from) }, (_, i) => from + i);
    if (focusedRow === null || focusedRow >= items.length || list.includes(focusedRow)) return list;
    return focusedRow < from ? [focusedRow, ...list] : [...list, focusedRow];
  }, [isVirtual, items, scrollTop, viewHeight, rowHeight, focusedRow]);

  const resize = (key: string, width: number, done: boolean) => {
    const next = layout.map((l) => (l.key === key ? { ...l, width: Math.round(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, width))) } : l));
    if (done) arrange(next);
    else setStored(next);
  };

  const empty = !loading && items.length === 0;
  const colCount = columns.length + (selectable ? 1 : 0) + (renderExpanded ? 1 : 0) + (pinRows ? 1 : 0);
  const batchOpen = selectable && selected.length > 0;
  // Control columns, in their order at the start of each row.
  const controlKeys = [renderExpanded && 'expand', selectable && 'select', pinRows && 'pin'].filter(Boolean) as ('expand' | 'select' | 'pin')[];
  const controls = controlKeys.length;
  const tableWidth = controls * CONTROL_WIDTH + shownLayout.reduce((sum, l) => sum + widthOf(l), 0);
  /** Class and position of a pinned cell. A number is the index of a visible column. */
  const pin = (index: number | 'expand' | 'select' | 'pin'): { className?: string; style?: { insetInlineStart: number } } => {
    if (!hasPinned || (typeof index === 'number' && !shownLayout[index].pinned)) return {};
    if (typeof index !== 'number') return { className: 'dt--table__cell--pinned', style: { insetInlineStart: controlKeys.indexOf(index) * CONTROL_WIDTH } };
    return {
      className: cx('dt--table__cell--pinned', !shownLayout[index + 1]?.pinned && 'dt--table__cell--pinned-last'),
      style: { insetInlineStart: controls * CONTROL_WIDTH + shownLayout.slice(0, index).reduce((sum, l) => sum + widthOf(l), 0) },
    };
  };
  const nameOf = (row: Row) => String(row[headers[0]?.key] ?? row.id);
  const settings = columnSettings || reorderColumns || pinColumns;
  const scrolls = !!scrollHeight || fixed;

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
        (toolbar || searchLabel || settings) && (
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
            {settings && (
              <Popover label="Columns" icon={Columns3Cog} align="end" size={size} hideLabel>
                {reorderColumns || pinColumns ? (
                  <ColumnSettings layout={layout} headers={headers} canHide={columnSettings} canMove={reorderColumns} canPin={pinColumns} onChange={arrange} />
                ) : (
                  <CheckboxGroup legend="Show columns">
                    {headers.map((h) => (
                      <Checkbox
                        key={h.key}
                        label={h.header}
                        checked={columns.includes(h)}
                        disabled={h.required}
                        onChange={() => arrange(layout.map((l) => (l.key === h.key ? { ...l, hidden: !l.hidden } : l)))}
                      />
                    ))}
                  </CheckboxGroup>
                )}
              </Popover>
            )}
          </div>
        )
      )}
      <div
        ref={scroller}
        className={cx('dt--data-table__content', scrolls && 'dt--data-table__content--scrolls')}
        onScroll={isVirtual ? (e) => setScrollTop(e.currentTarget.scrollTop) : undefined}
        style={scrollHeight ? { maxBlockSize: scrollHeight } : undefined}
        tabIndex={scrolls ? 0 : undefined}
        role={scrolls ? 'region' : undefined}
        aria-label={scrolls ? `${title}, table` : undefined}
      >
        <table
          className={cx('dt--table', fixed && 'dt--table--fixed')}
          style={fixed ? { minInlineSize: tableWidth } : undefined}
          aria-labelledby={`${id}-title`}
          aria-describedby={description ? `${id}-desc` : undefined}
          aria-busy={loading || undefined}
          aria-rowcount={isVirtual ? items.length + 1 : undefined}
        >
          {fixed && (
            <colgroup>
              {Array.from({ length: controls }, (_, i) => (
                <col key={i} style={{ inlineSize: CONTROL_WIDTH }} />
              ))}
              {/* The last column takes the space that is left. */}
              {shownLayout.map((l, i) => (
                <col key={l.key} style={i < shownLayout.length - 1 ? { inlineSize: widthOf(l) } : undefined} />
              ))}
            </colgroup>
          )}
          <thead>
            <tr aria-rowindex={isVirtual ? 1 : undefined}>
              {renderExpanded && (
                <th scope="col" style={pin('expand').style} className={cx('dt--table__control', pin('expand').className)}>
                  <span className="dt--visually-hidden">Details</span>
                </th>
              )}
              {selectable && (
                <th scope="col" style={pin('select').style} className={cx('dt--table__control', pin('select').className)}>
                  <Checkbox
                    label={<span className="dt--visually-hidden">{`Select all ${visibleIds.length} ${itemName}`}</span>}
                    checked={allSelected}
                    indeterminate={selectedVisible.length > 0 && !allSelected}
                    disabled={loading || visibleIds.length === 0}
                    onChange={toggleAll}
                  />
                </th>
              )}
              {pinRows && (
                <th scope="col" style={pin('pin').style} className={cx('dt--table__control', pin('pin').className)}>
                  <span className="dt--visually-hidden">Pinned</span>
                </th>
              )}
              {columns.map((h, ci) => {
                const direction: Direction = sort.key === h.key ? sort.direction : 'none';
                const Icon = direction === 'ascending' ? ArrowUp : direction === 'descending' ? ArrowDown : ArrowUpDown;
                return (
                  <th
                    key={h.key}
                    scope="col"
                    aria-sort={h.sortable && direction !== 'none' ? direction : undefined}
                    style={pin(ci).style}
                    className={cx(h.align === 'end' && 'dt--table__cell--end', pin(ci).className)}
                  >
                    {h.sortable ? (
                      <button type="button" className="dt--table__sort" onClick={() => toggleSort(h)} disabled={loading || empty}>
                        <span>{h.header}</span>
                        <Icon size={16} aria-hidden className={cx('dt--table__sort-icon', direction !== 'none' && 'dt--table__sort-icon--active')} />
                      </button>
                    ) : (
                      h.header
                    )}
                    {resizableColumns && ci < columns.length - 1 && <ResizeHandle label={`Width of ${h.header}`} width={widthOf(shownLayout[ci])} onResize={(w, done) => resize(h.key, w, done)} />}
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
              drawn.map((at, di) => {
                const item = items[at];
                const gap = at - (di ? drawn[di - 1] + 1 : 0);
                const rowProps = isVirtual ? { 'data-row': true, 'aria-rowindex': at + 2, onFocus: () => setFocusedRow(at), onBlur: () => setFocusedRow(null) } : {};
                const spacer = gap > 0 && <Spacer height={gap * rowHeight} colSpan={colCount} />;
                if (item.kind === 'group') {
                  return (
                    <Fragment key={`group-${item.value}`}>
                      {spacer}
                      <tr className="dt--table__group" {...rowProps}>
                        <td colSpan={colCount}>
                          <button type="button" className="dt--table__group-toggle" aria-expanded={item.open} onClick={() => toggleIn(setClosedGroups, item.value)}>
                            <ChevronRight size={16} aria-hidden className={cx('dt--table__chevron', item.open && 'dt--table__chevron--open')} />
                            <span>{item.value}</span>
                            <span className="dt--table__group-count" aria-hidden>
                              {item.count}
                            </span>
                            <span className="dt--visually-hidden">{`, ${item.count} ${itemName}`}</span>
                          </button>
                        </td>
                      </tr>
                    </Fragment>
                  );
                }
                const { row } = item;
                const isSelected = selectedSet.has(row.id);
                const isOpen = expanded.has(row.id);
                const first = nameOf(row);
                const cellContent = (h: DataTableAdvancedHeader<Row>) => {
                  const text = String(row[h.key] ?? '');
                  const value = h.render ? h.render(row) : text;
                  if (!h.edit || !onCellEdit) return value;
                  const cell = `${row.id}/${h.key}`;
                  return (
                    <EditableCell
                      label={`${h.header} of ${first}`}
                      value={text}
                      editor={h.edit}
                      row={row}
                      editing={editing === cell}
                      onOpen={() => setEditing(cell)}
                      onClose={() => setEditing((e) => (e === cell ? null : e))}
                      onSave={(next) => {
                        onCellEdit(row, h.key, next);
                        setAnnouncement(`${h.header} of ${first} changed to ${next}`);
                      }}
                    >
                      {value}
                    </EditableCell>
                  );
                };
                return (
                  <Fragment key={row.id}>
                    {spacer}
                    <tr className={cx(isSelected && 'dt--table__row--selected', isOpen && 'dt--table__row--expanded')} aria-selected={selectable ? isSelected : undefined} {...rowProps}>
                      {renderExpanded && (
                        <td style={pin('expand').style} className={cx('dt--table__control', pin('expand').className)}>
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
                        <td style={pin('select').style} className={cx('dt--table__control', pin('select').className)}>
                          <Checkbox label={<span className="dt--visually-hidden">{`Select ${first}`}</span>} checked={isSelected} onChange={() => toggleRow(row)} />
                        </td>
                      )}
                      {pinRows && (
                        <td style={pin('pin').style} className={cx('dt--table__control', 'dt--table__control--pin', pin('pin').className)}>
                          <button
                            type="button"
                            className={cx('dt--table__pin', pinnedSet.has(row.id) && 'dt--table__pin--pinned')}
                            aria-label={pinLabel(first)}
                            aria-pressed={pinnedSet.has(row.id)}
                            onClick={() => togglePin(row, first)}
                          >
                            <Star size={16} aria-hidden />
                          </button>
                        </td>
                      )}
                      {columns.map((h, ci) => (
                        <td
                          key={h.key}
                          style={pin(ci).style}
                          className={cx(h.align === 'end' && 'dt--table__cell--end', pin(ci).className)}
                          title={fixed && !h.render && !h.edit ? String(row[h.key] ?? '') : undefined}
                        >
                          {ci === 0 && getSubRows ? (
                            <span className="dt--table__nested" style={{ paddingInlineStart: `calc(${item.level - 1} * var(--dt-spacing-06))` }}>
                              {item.children > 0 ? (
                                <button
                                  type="button"
                                  className="dt--table__nested-toggle"
                                  aria-expanded={item.open}
                                  aria-label={`Rows below ${first}, ${item.children}`}
                                  disabled={searching}
                                  onClick={() => toggleIn(setOpenRows, row.id)}
                                >
                                  <ChevronRight size={16} aria-hidden className={cx('dt--table__chevron', item.open && 'dt--table__chevron--open')} />
                                </button>
                              ) : (
                                <span className="dt--table__nested-space" />
                              )}
                              <span className="dt--table__nested-text">
                                {cellContent(h)}
                                {item.level > 1 && <span className="dt--visually-hidden">{`, level ${item.level}`}</span>}
                              </span>
                            </span>
                          ) : (
                            cellContent(h)
                          )}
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
            {!loading && drawn.length > 0 && drawn[drawn.length - 1] < items.length - 1 && <Spacer height={(items.length - 1 - drawn[drawn.length - 1]) * rowHeight} colSpan={colCount} />}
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
      {pageSizes && paged && !loading && sorted.length > 0 && (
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
        {loading ? `Loading ${title.toLowerCase()}` : query && !announcement ? `${visibleIds.length} ${itemName} match` : announcement}
      </div>
    </section>
  );
}
