import { CircleX, Search } from '@dtrust/icons';
import { useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Button } from './Button';
import { cx, useDtId } from './util';

// CMP-045 Query editor: a filter query with field names, values and the operators AND, OR and NOT.

export interface QueryField {
  name: string;
  description?: string;
  /** Known values, offered after "field:". */
  values?: string[];
}

export type QueryTokenKind = 'field' | 'value' | 'operator' | 'paren' | 'text' | 'space' | 'error';

export interface QueryToken {
  kind: QueryTokenKind;
  text: string;
  start: number;
}

export interface QueryError {
  start: number;
  end: number;
  message: string;
}

const OPERATORS = ['AND', 'OR', 'NOT'];

/** Splits a query into tokens for highlighting and checking. */
export function tokenizeQuery(query: string, fields: QueryField[]): QueryToken[] {
  const known = new Set(fields.map((f) => f.name));
  const tokens: QueryToken[] = [];
  const re = /(\s+)|([()])|("(?:[^"\\]|\\.)*"?)|([A-Za-z_][\w.-]*)(:)((?:"(?:[^"\\]|\\.)*"?)|[^\s()]*)|([^\s()]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(query))) {
    const start = m.index;
    if (m[1]) tokens.push({ kind: 'space', text: m[1], start });
    else if (m[2]) tokens.push({ kind: 'paren', text: m[2], start });
    else if (m[3]) tokens.push({ kind: 'text', text: m[3], start });
    else if (m[4]) {
      tokens.push({ kind: known.has(m[4]) ? 'field' : 'error', text: `${m[4]}:`, start });
      if (m[6]) tokens.push({ kind: 'value', text: m[6], start: start + m[4].length + 1 });
    } else if (m[7]) tokens.push({ kind: OPERATORS.includes(m[7]) ? 'operator' : 'text', text: m[7], start });
  }
  return tokens;
}

/** Returns the first problem in a query, or null. */
export function checkQuery(query: string, fields: QueryField[]): QueryError | null {
  const tokens = tokenizeQuery(query, fields).filter((t) => t.kind !== 'space');
  let depth = 0;
  let open = -1;
  for (let i = 0; i < tokens.length; i += 1) {
    const t = tokens[i];
    const end = t.start + t.text.length;
    if (t.kind === 'error') {
      const name = t.text.slice(0, -1);
      return { start: t.start, end, message: `Unknown field "${name}". Fields: ${fields.map((f) => f.name).join(', ')}.` };
    }
    if (t.kind === 'field' && tokens[i + 1]?.kind !== 'value') return { start: t.start, end, message: `Add a value after "${t.text}".` };
    if ((t.kind === 'text' || t.kind === 'value') && t.text.startsWith('"') && (t.text.length === 1 || !t.text.endsWith('"'))) return { start: t.start, end, message: 'Close the quotation mark.' };
    if (t.kind === 'operator') {
      const prev = tokens[i - 1];
      const next = tokens[i + 1];
      if (t.text !== 'NOT' && (!prev || prev.kind === 'operator' || prev.text === '(')) return { start: t.start, end, message: `Add a condition before ${t.text}.` };
      if (!next || (next.kind === 'operator' && next.text !== 'NOT') || next.text === ')') return { start: t.start, end, message: `Add a condition after ${t.text}.` };
    }
    if (t.text === '(' && t.kind === 'paren') {
      if (depth === 0) open = t.start;
      depth += 1;
    }
    if (t.text === ')' && t.kind === 'paren') {
      depth -= 1;
      if (depth < 0) return { start: t.start, end, message: 'Remove the closing parenthesis or add an opening one.' };
    }
  }
  if (depth > 0) return { start: open, end: open + 1, message: 'Close the parenthesis.' };
  return null;
}

interface Suggestion {
  label: string;
  insert: string;
  description?: string;
}

function wordAt(query: string, caret: number) {
  let s = caret;
  while (s > 0 && !/[\s()]/.test(query[s - 1])) s -= 1;
  return { start: s, word: query.slice(s, caret) };
}

export interface QueryEditorProps {
  label: string;
  value: string;
  onChange: (query: string) => void;
  /** Runs the query. Called with Enter, or with the run button. */
  onSubmit: (query: string) => void;
  fields: QueryField[];
  /** Earlier queries, offered when the field is empty. */
  history?: string[];
  placeholder?: string;
  helperText?: ReactNode;
  /** A problem the product found when it ran the query. Problems in the syntax are found by the editor. */
  invalidText?: string;
  /** Label of the run button. */
  submitText?: string;
  /** Secondary by default, so the page keeps one primary action (QA-003 DQ-26). */
  submitKind?: 'primary' | 'secondary' | 'tertiary';
  disabled?: boolean;
}

export function QueryEditor({ label, value, onChange, onSubmit, fields, history = [], placeholder, helperText, invalidText, submitText = 'Run query', submitKind = 'secondary', disabled = false }: QueryEditorProps) {
  const id = useDtId('query');
  const area = useRef<HTMLTextAreaElement>(null);
  const [caret, setCaret] = useState(0);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [showError, setShowError] = useState(false);
  const tokens = useMemo(() => tokenizeQuery(value, fields), [value, fields]);
  const syntax = useMemo(() => checkQuery(value, fields), [value, fields]);
  const error = showError && syntax ? syntax.message : invalidText;

  const suggestions = useMemo<Suggestion[]>(() => {
    if (!value.trim()) return history.slice(0, 5).map((h) => ({ label: h, insert: h, description: 'Recent query' }));
    const { word } = wordAt(value, caret);
    const colon = word.indexOf(':');
    if (colon > 0) {
      const field = fields.find((f) => f.name === word.slice(0, colon));
      const typed = word.slice(colon + 1).replace(/^"/, '').toLowerCase();
      return (field?.values ?? [])
        .filter((v) => v.toLowerCase().startsWith(typed) && v.toLowerCase() !== typed)
        .slice(0, 8)
        .map((v) => ({ label: v, insert: `${field!.name}:${/\s/.test(v) ? `"${v}"` : v} `, description: field!.name }));
    }
    if (!word) return [];
    const w = word.toLowerCase();
    return [
      ...fields.filter((f) => f.name.toLowerCase().startsWith(w)).map((f) => ({ label: `${f.name}:`, insert: `${f.name}:`, description: f.description })),
      ...OPERATORS.filter((o) => o.toLowerCase().startsWith(w) && o.toLowerCase() !== w).map((o) => ({ label: o, insert: `${o} `, description: 'Operator' })),
    ].slice(0, 8);
  }, [value, caret, fields, history]);
  const listOpen = open && suggestions.length > 0 && !disabled;

  useLayoutEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.blockSize = 'auto';
    el.style.blockSize = `${el.scrollHeight}px`;
  }, [value]);

  const accept = (s: Suggestion) => {
    const whole = !value.trim();
    const { start } = wordAt(value, caret);
    const next = whole ? s.insert : value.slice(0, start) + s.insert + value.slice(caret);
    const pos = whole ? next.length : start + s.insert.length;
    onChange(next);
    setActive(0);
    setOpen(!s.insert.endsWith(' ') && !whole);
    requestAnimationFrame(() => {
      area.current?.setSelectionRange(pos, pos);
      setCaret(pos);
    });
  };
  const submit = () => {
    setShowError(true);
    setOpen(false);
    if (!checkQuery(value, fields)) onSubmit(value.trim());
  };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (listOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      setActive((a) => (a + (e.key === 'ArrowDown' ? 1 : -1) + suggestions.length) % suggestions.length);
    } else if (e.key === 'ArrowDown' && e.ctrlKey) {
      e.preventDefault();
      setOpen(true);
    } else if (listOpen && (e.key === 'Tab' || (e.key === 'Enter' && !e.shiftKey))) {
      e.preventDefault();
      accept(suggestions[active]);
    } else if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    } else if (e.key === 'Escape' && listOpen) {
      e.preventDefault();
      setOpen(false);
    }
  };
  const errorRange = showError && syntax ? syntax : null;
  const describedBy = [`${id}-hint`, helperText && `${id}-helper`, error && `${id}-error`].filter(Boolean).join(' ');

  return (
    <div className={cx('dt--field', 'dt--query', error && 'dt--field--invalid', disabled && 'dt--query--disabled')}>
      <label className="dt--label" htmlFor={`${id}-input`}>
        {label}
      </label>
      <div className="dt--query__row">
        <div className="dt--query__box">
          <Search size={16} aria-hidden className="dt--query__icon" />
          <div className="dt--query__editor">
            <pre className="dt--query__highlight" aria-hidden>
              {tokens.map((t) => {
                const bad = errorRange && t.start < errorRange.end && t.start + t.text.length > errorRange.start;
                return (
                  <span key={t.start} className={cx(`dt--query__token--${t.kind}`, bad && 'dt--query__token--invalid')}>
                    {t.text}
                  </span>
                );
              })}
              {'\n'}
            </pre>
            <textarea
              ref={area}
              id={`${id}-input`}
              className="dt--query__input"
              rows={1}
              aria-autocomplete="list"
              aria-controls={listOpen ? `${id}-list` : undefined}
              aria-activedescendant={listOpen ? `${id}-list-${active}` : undefined}
              aria-invalid={!!error || undefined}
              aria-describedby={describedBy}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              placeholder={placeholder}
              disabled={disabled}
              value={value}
              onChange={(e) => {
                onChange(e.target.value);
                setCaret(e.target.selectionStart);
                setOpen(true);
                setActive(0);
                setShowError(false);
              }}
              onSelect={(e) => setCaret(e.currentTarget.selectionStart)}
              onFocus={() => !value && history.length && setOpen(true)}
              onBlur={() => setOpen(false)}
              onKeyDown={onKey}
            />
          </div>
          {error && <CircleX size={16} aria-hidden className="dt--query__invalid" />}
          {listOpen && (
            <ul id={`${id}-list`} role="listbox" aria-label={`Suggestions for ${label}`} className="dt--query__list">
              {suggestions.map((s, i) => (
                <li
                  key={`${s.label}-${i}`}
                  id={`${id}-list-${i}`}
                  role="option"
                  aria-selected={i === active}
                  className={cx('dt--query__option', i === active && 'dt--query__option--active')}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => accept(s)}
                  onPointerEnter={() => setActive(i)}
                >
                  <span className="dt--query__option-label">{s.label}</span>
                  {s.description && <span className="dt--query__option-description">{s.description}</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
        <Button kind={submitKind} size="md" onClick={submit} disabled={disabled}>
          {submitText}
        </Button>
      </div>
      <div className="dt--visually-hidden" aria-live="polite">
        {listOpen ? `${suggestions.length} ${suggestions.length === 1 ? 'suggestion' : 'suggestions'}. Use the arrow keys to choose one.` : ''}
      </div>
      <p id={`${id}-hint`} className="dt--visually-hidden">
        Enter runs the query. Shift and Enter adds a line. Suggestions appear as you type; Tab accepts one.
      </p>
      {helperText && (
        <div className="dt--helper" id={`${id}-helper`}>
          {helperText}
        </div>
      )}
      {error && (
        <div className="dt--error-text" id={`${id}-error`} role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
