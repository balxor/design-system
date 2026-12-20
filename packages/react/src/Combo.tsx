import { Check, ChevronDown, CircleX, X, type Icon } from '@balxor/icons';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx, useDtId, type ControlSize } from './util';

// CMP-005 Select and dropdown: the combo box and multiselect variants, following the WAI-ARIA combobox pattern.

export interface ComboItem {
  id: string;
  label: string;
  /** A second line, such as an IP address or an owner. */
  description?: string;
  /** Shown before the label in the list, and in the field of a dropdown. */
  icon?: Icon;
  disabled?: boolean;
}

interface FieldProps {
  label: string;
  items: ComboItem[];
  helperText?: ReactNode;
  invalid?: boolean;
  invalidText?: string;
  placeholder?: string;
  size?: ControlSize;
  disabled?: boolean;
  /** Shown when the filter matches no option. */
  emptyText?: string;
  className?: string;
}

const matches = (item: ComboItem, text: string) => {
  const t = text.trim().toLowerCase();
  return !t || item.label.toLowerCase().includes(t) || (item.description ?? '').toLowerCase().includes(t);
};

export function useListbox(options: ComboItem[], open: boolean) {
  const [active, setActive] = useState(-1);
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (!open) setActive(-1);
  }, [open]);
  useEffect(() => {
    // After the filter changes, the first option that is not disabled becomes active.
    if (!open) return;
    if (active < 0 || active >= options.length || options[active]?.disabled) setActive(options.findIndex((o) => !o.disabled));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options]);
  useEffect(() => {
    if (active < 0) return;
    const el = list.current?.children[active] as HTMLElement | undefined;
    el?.scrollIntoView?.({ block: 'nearest' });
  }, [active]);
  const step = (dir: 1 | -1, from = active) => {
    if (!options.length) return;
    let i = from;
    for (let n = 0; n < options.length; n += 1) {
      i = (i + dir + options.length) % options.length;
      if (!options[i].disabled) return setActive(i);
    }
  };
  return { active, setActive, step, list };
}

export function Options({
  id,
  label,
  options,
  active,
  selected,
  multi,
  list,
  emptyText,
  onPick,
  onHover,
}: {
  id: string;
  label: string;
  options: ComboItem[];
  active: number;
  selected: (id: string) => boolean;
  multi: boolean;
  list: React.RefObject<HTMLUListElement | null>;
  emptyText: string;
  onPick: (item: ComboItem) => void;
  onHover: (i: number) => void;
}) {
  return (
    <div className="dt--combo__popup">
      <ul ref={list} id={id} role="listbox" aria-label={label} aria-multiselectable={multi || undefined} className="dt--combo__list">
        {options.map((item, i) => (
          <li
            key={item.id}
            id={`${id}-${i}`}
            role="option"
            aria-selected={selected(item.id)}
            aria-disabled={item.disabled || undefined}
            className={cx('dt--combo__option', i === active && 'dt--combo__option--active')}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => !item.disabled && onPick(item)}
            onPointerEnter={() => onHover(i)}
          >
            {multi && <span className={cx('dt--combo__box', selected(item.id) && 'dt--combo__box--checked')} aria-hidden>{selected(item.id) && <Check size={16} />}</span>}
            {item.icon && <item.icon size={16} aria-hidden className="dt--combo__icon" />}
            <span className="dt--combo__text">
              <span>{item.label}</span>
              {item.description && <span className="dt--combo__description">{item.description}</span>}
            </span>
            {!multi && selected(item.id) && <Check size={16} aria-hidden className="dt--combo__check" />}
          </li>
        ))}
      </ul>
      {options.length === 0 && (
        <p className="dt--combo__empty" role="status">
          {emptyText}
        </p>
      )}
    </div>
  );
}

export function FieldFrame({ id, label, helperText, invalid, invalidText, className, size, disabled, children }: { id: string; label: string; helperText?: ReactNode; invalid: boolean; invalidText?: string; className?: string; size: ControlSize; disabled: boolean; children: ReactNode }) {
  return (
    <div className={cx('dt--field', 'dt--combo', `dt--size-${size}`, invalid && 'dt--field--invalid', disabled && 'dt--combo--disabled', className)}>
      <label className="dt--label" htmlFor={`${id}-input`} id={`${id}-label`}>
        {label}
      </label>
      {children}
      {helperText && (
        <div className="dt--helper" id={`${id}-helper`}>
          {helperText}
        </div>
      )}
      {invalid && invalidText && (
        <div className="dt--error-text" id={`${id}-error`} role="alert">
          {invalidText}
        </div>
      )}
    </div>
  );
}

export interface ComboBoxProps extends FieldProps {
  value: string | null;
  onChange: (id: string | null) => void;
}

export function ComboBox({ label, items, value, onChange, helperText, invalid = false, invalidText, placeholder, size = 'md', disabled = false, emptyText = 'No options match.', className }: ComboBoxProps) {
  const id = useDtId('combo');
  const selectedItem = items.find((i) => i.id === value) ?? null;
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(selectedItem?.label ?? '');
  const [filtering, setFiltering] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const options = useMemo(() => (filtering ? items.filter((i) => matches(i, text)) : items), [items, text, filtering]);
  const lb = useListbox(options, open);

  useEffect(() => {
    if (!open) setText(selectedItem?.label ?? '');
  }, [selectedItem?.label, open]);

  const openList = (to?: 'first' | 'last') => {
    setOpen(true);
    const cur = options.findIndex((o) => o.id === value);
    if (to === 'last') lb.step(-1, 0);
    else if (cur >= 0) lb.setActive(cur);
    else lb.step(1, -1);
  };
  const close = () => {
    setOpen(false);
    setFiltering(false);
  };
  const pick = (item: ComboItem) => {
    onChange(item.id);
    setText(item.label);
    close();
    input.current?.focus();
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open || e.altKey) return openList('first');
      lb.step(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) return openList('last');
      lb.step(-1);
    } else if (e.key === 'Enter' && open) {
      e.preventDefault();
      const item = options[lb.active];
      if (item && !item.disabled) pick(item);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      if (open) close();
      else if (value !== null || text) {
        onChange(null);
        setText('');
      }
    } else if (e.key === 'Tab' && open) {
      close();
    }
  };
  const describedBy = [helperText && `${id}-helper`, invalid && invalidText && `${id}-error`].filter(Boolean).join(' ') || undefined;

  return (
    <FieldFrame id={id} label={label} helperText={helperText} invalid={invalid} invalidText={invalidText} className={className} size={size} disabled={disabled}>
      <div className="dt--field__wrapper dt--combo__wrapper">
        <input
          ref={input}
          id={`${id}-input`}
          className={cx('dt--input', 'dt--combo__input', `dt--size-${size}`)}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open && lb.active >= 0 ? `${id}-list-${lb.active}` : undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          autoComplete="off"
          placeholder={placeholder}
          disabled={disabled}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setFiltering(true);
            setOpen(true);
            lb.setActive(0);
          }}
          onKeyDown={onKey}
          onBlur={close}
          onClick={() => !open && openList()}
        />
        <span className="dt--combo__controls">
          {invalid && <CircleX size={16} aria-hidden className="dt--combo__invalid" />}
          {(value !== null || text) && !disabled && (
            <button
              type="button"
              className="dt--combo__clear"
              aria-label="Clear selection"
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => {
                onChange(null);
                setText('');
                input.current?.focus();
              }}
            >
              <X size={16} aria-hidden />
            </button>
          )}
          <button type="button" tabIndex={-1} className="dt--combo__toggle" aria-label={open ? 'Close list' : 'Open list'} disabled={disabled} onPointerDown={(e) => e.preventDefault()} onClick={() => (open ? close() : (input.current?.focus(), openList()))}>
            <ChevronDown size={16} aria-hidden />
          </button>
        </span>
        {open && (
          <Options id={`${id}-list`} label={label} options={options} active={lb.active} selected={(i) => i === value} multi={false} list={lb.list} emptyText={emptyText} onPick={pick} onHover={lb.setActive} />
        )}
      </div>
    </FieldFrame>
  );
}

export interface DropdownProps extends Omit<FieldProps, 'emptyText'> {
  value: string | null;
  onChange: (id: string) => void;
}

/** One choice from a list whose options need icons or descriptions. Other lists use the native Select. */
export function Dropdown({ label, items, value, onChange, helperText, invalid = false, invalidText, placeholder = 'Choose an option', size = 'md', disabled = false, className }: DropdownProps) {
  const id = useDtId('dropdown');
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const typed = useRef({ text: '', at: 0 });
  const lb = useListbox(items, open);
  const selectedItem = items.find((i) => i.id === value);
  const SelectedIcon = selectedItem?.icon;
  const close = () => setOpen(false);
  const openList = () => {
    setOpen(true);
    const cur = items.findIndex((i) => i.id === value && !i.disabled);
    if (cur >= 0) lb.setActive(cur);
    else lb.step(1, -1);
  };
  const pick = (item: ComboItem) => {
    onChange(item.id);
    close();
    button.current?.focus();
  };
  // Letters typed within half a second of each other form one text, as in a native select.
  const typing = () => typed.current.text !== '' && Date.now() - typed.current.at < 500;
  const typeAhead = (key: string) => {
    typed.current = { text: (typing() ? typed.current.text : '') + key.toLowerCase(), at: Date.now() };
    const hit = items.findIndex((i) => !i.disabled && i.label.toLowerCase().startsWith(typed.current.text));
    if (!open) openList();
    if (hit >= 0) lb.setActive(hit);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (open) lb.step(e.key === 'ArrowDown' ? 1 : -1);
      else openList();
    } else if (open && (e.key === 'Home' || e.key === 'End')) {
      e.preventDefault();
      lb.step(e.key === 'Home' ? 1 : -1, e.key === 'Home' ? -1 : items.length);
    } else if (e.key === 'Enter' || (e.key === ' ' && !typing())) {
      e.preventDefault();
      if (!open) return openList();
      const item = items[lb.active];
      if (item && !item.disabled) pick(item);
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      typeAhead(e.key);
    }
  };
  const describedBy = [helperText && `${id}-helper`, invalid && invalidText && `${id}-error`].filter(Boolean).join(' ') || undefined;

  return (
    <FieldFrame id={id} label={label} helperText={helperText} invalid={invalid} invalidText={invalidText} className={className} size={size} disabled={disabled}>
      <div className="dt--field__wrapper dt--combo__wrapper">
        <button
          ref={button}
          id={`${id}-input`}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open && lb.active >= 0 ? `${id}-list-${lb.active}` : undefined}
          aria-labelledby={`${id}-label ${id}-input`}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          disabled={disabled}
          className={cx('dt--input', 'dt--combo__input', 'dt--combo__button', 'dt--dropdown__button', `dt--size-${size}`, !selectedItem && 'dt--combo__button--placeholder')}
          onClick={() => (open ? close() : openList())}
          onKeyDown={onKey}
          onBlur={close}
        >
          {SelectedIcon && <SelectedIcon size={16} aria-hidden className="dt--combo__icon" />}
          <span className="dt--dropdown__value">{selectedItem?.label ?? placeholder}</span>
          {invalid && <CircleX size={16} aria-hidden className="dt--combo__invalid" />}
          <ChevronDown size={16} aria-hidden className="dt--dropdown__chevron" />
        </button>
        {open && <Options id={`${id}-list`} label={label} options={items} active={lb.active} selected={(i) => i === value} multi={false} list={lb.list} emptyText="" onPick={pick} onHover={lb.setActive} />}
      </div>
    </FieldFrame>
  );
}

export interface MultiSelectProps extends FieldProps {
  value: string[];
  onChange: (ids: string[]) => void;
  /** Adds a text filter to the field, for more than about 20 options. */
  filterable?: boolean;
  /** Names the options in announcements, such as "hosts". */
  itemName?: string;
}

export function MultiSelect({ label, items, value, onChange, helperText, invalid = false, invalidText, placeholder = 'Choose options', size = 'md', disabled = false, emptyText = 'No options match.', className, filterable = false, itemName = 'options' }: MultiSelectProps) {
  const id = useDtId('multi');
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const field = useRef<HTMLInputElement & HTMLButtonElement>(null);
  const options = useMemo(() => items.filter((i) => matches(i, text)), [items, text]);
  const lb = useListbox(options, open);
  const selected = (itemId: string) => value.includes(itemId);
  const toggle = (item: ComboItem) => {
    const next = selected(item.id) ? value.filter((v) => v !== item.id) : [...value, item.id];
    onChange(next);
    setMessage(`${item.label} ${selected(item.id) ? 'removed' : 'selected'}. ${next.length} ${itemName} selected.`);
  };
  const close = () => {
    setOpen(false);
    setText('');
  };
  const openList = () => {
    setOpen(true);
    lb.step(1, -1);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) return openList();
      lb.step(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) return openList();
      lb.step(-1);
    } else if ((e.key === 'Enter' || (e.key === ' ' && !filterable)) && open) {
      e.preventDefault();
      const item = options[lb.active];
      if (item && !item.disabled) toggle(item);
    } else if ((e.key === 'Enter' || e.key === ' ') && !open && !filterable) {
      e.preventDefault();
      openList();
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab' && open) {
      close();
    }
  };
  const describedBy = [helperText && `${id}-helper`, invalid && invalidText && `${id}-error`].filter(Boolean).join(' ') || undefined;
  const common = {
    id: `${id}-input`,
    role: 'combobox' as const,
    'aria-expanded': open,
    'aria-controls': `${id}-list`,
    'aria-activedescendant': open && lb.active >= 0 ? `${id}-list-${lb.active}` : undefined,
    'aria-invalid': invalid || undefined,
    'aria-describedby': [describedBy, value.length ? `${id}-count` : ''].filter(Boolean).join(' ') || undefined,
    disabled,
    onKeyDown: onKey,
    onBlur: close,
  };
  const summary = value.length === 0 ? placeholder : value.length === 1 ? (items.find((i) => i.id === value[0])?.label ?? placeholder) : `${value.length} ${itemName} selected`;

  return (
    <FieldFrame id={id} label={label} helperText={helperText} invalid={invalid} invalidText={invalidText} className={className} size={size} disabled={disabled}>
      <div className="dt--field__wrapper dt--combo__wrapper">
        {value.length > 0 && (
          <span className="dt--combo__count">
            <span id={`${id}-count`}>{`${value.length}`}<span className="dt--visually-hidden"> {itemName} selected</span></span>
            <button type="button" className="dt--combo__count-clear" aria-label={`Clear ${value.length} selected ${itemName}`} disabled={disabled} onPointerDown={(e) => e.preventDefault()} onClick={() => { onChange([]); setMessage(`All ${itemName} cleared.`); field.current?.focus(); }}>
              <X size={16} aria-hidden />
            </button>
          </span>
        )}
        {filterable ? (
          <input
            ref={field}
            {...common}
            className={cx('dt--input', 'dt--combo__input', `dt--size-${size}`)}
            aria-autocomplete="list"
            autoComplete="off"
            placeholder={value.length ? `Filter ${itemName}` : placeholder}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setOpen(true);
              lb.setActive(0);
            }}
            onClick={() => !open && openList()}
          />
        ) : (
          <button ref={field} type="button" {...common} aria-labelledby={`${id}-label ${id}-input`} className={cx('dt--input', 'dt--combo__input', 'dt--combo__button', `dt--size-${size}`, value.length === 0 && 'dt--combo__button--placeholder')} onClick={() => (open ? close() : openList())}>
            {value.length > 1 ? `${itemName.charAt(0).toUpperCase()}${itemName.slice(1)}` : summary}
          </button>
        )}
        <span className="dt--combo__controls">
          {invalid && <CircleX size={16} aria-hidden className="dt--combo__invalid" />}
          <button type="button" tabIndex={-1} className="dt--combo__toggle" aria-label={open ? 'Close list' : 'Open list'} disabled={disabled} onPointerDown={(e) => e.preventDefault()} onClick={() => { field.current?.focus(); if (open) close(); else openList(); }}>
            <ChevronDown size={16} aria-hidden />
          </button>
        </span>
        {open && <Options id={`${id}-list`} label={label} options={options} active={lb.active} selected={selected} multi list={lb.list} emptyText={emptyText} onPick={toggle} onHover={lb.setActive} />}
      </div>
      <div className="dt--visually-hidden" aria-live="polite">
        {message}
      </div>
    </FieldFrame>
  );
}
