import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Search as SearchIcon } from '@balxor/icons';
import { cx, useDtId } from './util';

// CMP-025 Command palette. Behavior: PAT-005.

export interface Command {
  id: string;
  label: string;
  group: 'Actions' | 'Records' | 'Pages' | 'Recent';
  /** Location or type, such as "Contract". */
  detail?: string;
  shortcut?: string;
  run: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: Command[];
  /** Commands shown while the field is empty. */
  recent?: Command[];
  /** Passes a request that matches no result to the AI feature of the product, as the result "Ask: ..." (PAT-005). */
  onAsk?: (request: string) => void;
}

type Result = Omit<Command, 'group'> & { group: Command['group'] | 'Ask' };

const GROUPS: Result['group'][] = ['Recent', 'Actions', 'Records', 'Pages', 'Ask'];

/** Opens the palette on Ctrl+K and Cmd+K from anywhere in the page (PAT-005). */
export function useCommandPaletteShortcut(open: () => void) {
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
}

export function CommandPalette({ open, onClose, commands, recent = [], onAsk }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnTo = useRef<Element | null>(null);
  const listId = useDtId('palette-list');
  const titleId = useDtId('palette-title');

  const request = query.trim();
  const results = useMemo<Result[]>(() => {
    const q = request.toLowerCase();
    const found = q ? commands.filter((c) => c.label.toLowerCase().includes(q) || c.detail?.toLowerCase().includes(q)) : recent;
    if (q && !found.length && onAsk) return [{ id: 'ask', label: `Ask: ${request}`, group: 'Ask', detail: 'AI', run: () => onAsk(request) }];
    return GROUPS.flatMap((g) => found.filter((c) => c.group === g));
  }, [request, commands, recent, onAsk]);
  const asking = results[0]?.group === 'Ask';

  useEffect(() => {
    if (open) {
      returnTo.current = document.activeElement;
      setQuery('');
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (returnTo.current instanceof HTMLElement) {
      returnTo.current.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    // Esc closes the palette wherever focus is, including before the field receives focus.
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const run = (c: Result | undefined) => {
    if (!c) return;
    onClose();
    c.run();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!results.length) return;
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((a) => (a + step + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === 'Tab') {
      // The field is the only focusable element; focus stays in the dialog.
      e.preventDefault();
    }
  };

  const optionId = (c: Result) => `${listId}-${c.id}`;
  let index = -1;

  return (
    <div className="dt--overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dt--command-palette" role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={onKeyDown}>
        <h2 id={titleId} className="dt--visually-hidden">
          Command palette
        </h2>
        <div className="dt--command-palette__field">
          <SearchIcon size={20} aria-hidden />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={results[active] ? optionId(results[active]) : undefined}
            aria-label="Search or run a command"
            placeholder="Search or run a command"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
          />
        </div>
        <div id={listId} role="listbox" aria-label="Results" className="dt--command-palette__list">
          {GROUPS.map((g) => {
            const items = results.filter((c) => c.group === g);
            if (!items.length) return null;
            const groupId = `${listId}-${g}`;
            return (
              <div key={g} role="group" aria-labelledby={groupId}>
                <div id={groupId} className="dt--command-palette__group" role="presentation">
                  {g}
                </div>
                {items.map((c) => {
                  index += 1;
                  const i = index;
                  return (
                    <div
                      key={c.id}
                      id={optionId(c)}
                      role="option"
                      aria-selected={i === active}
                      className={cx('dt--command-palette__option', i === active && 'dt--command-palette__option--active')}
                      onMouseMove={() => setActive(i)}
                      onClick={() => run(c)}
                    >
                      <span className="dt--command-palette__label">{c.label}</span>
                      {c.detail && <span className="dt--command-palette__detail">{c.detail}</span>}
                      {c.shortcut && <kbd className="dt--command-palette__shortcut">{c.shortcut}</kbd>}
                    </div>
                  );
                })}
              </div>
            );
          })}
          {!results.length && <div className="dt--command-palette__empty">No results for "{query}"</div>}
        </div>
        <div className="dt--command-palette__status" role="status">
          {asking ? 'No results. Enter to ask the AI feature, Esc to close.' : `${results.length} ${results.length === 1 ? 'result' : 'results'}. Arrow keys to move, Enter to run, Esc to close.`}
        </div>
      </div>
    </div>
  );
}
