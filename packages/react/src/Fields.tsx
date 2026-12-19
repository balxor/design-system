import { forwardRef, useEffect, useRef, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react';
import { X, CircleX, Eye, EyeOff, Search as SearchIcon } from '@balxor/icons';
import { Button } from './Button';
import { cx, useDtId, type ControlSize } from './util';

// CMP-004 Text input. With `type="password"` the field gets a button that shows and hides the value.

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  helperText?: ReactNode;
  invalid?: boolean;
  invalidText?: string;
  size?: ControlSize;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { label, helperText, invalid = false, invalidText, size = 'md', className, id, type, ...rest },
  ref,
) {
  const autoId = useDtId('input');
  const inputId = id ?? autoId;
  const isPassword = type === 'password';
  const [shown, setShown] = useState(false);
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const describedBy = [helperText && helperId, invalid && invalidText && errorId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={cx('dt--field', invalid && 'dt--field--invalid', className)}>
      <label className="dt--label" htmlFor={inputId}>
        {label}
      </label>
      <div className={cx('dt--field__wrapper', isPassword && 'dt--password', isPassword && `dt--size-${size}`)}>
        <input
          ref={ref}
          id={inputId}
          className={cx('dt--input', `dt--size-${size}`)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          type={isPassword && shown ? 'text' : type}
          {...(isPassword && { spellCheck: false, autoCapitalize: 'none' })}
          {...rest}
        />
        {invalid && <CircleX size={16} aria-hidden className="dt--field__icon" />}
        {isPassword && (
          <button type="button" className="dt--password__toggle" aria-label={`${shown ? 'Hide' : 'Show'} ${label}`} aria-controls={inputId} disabled={rest.disabled} onClick={() => setShown(!shown)}>
            {shown ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
          </button>
        )}
      </div>
      {helperText && (
        <div className="dt--helper" id={helperId}>
          {helperText}
        </div>
      )}
      {invalid && invalidText && (
        <div className="dt--error-text" id={errorId} role="alert">
          {invalidText}
        </div>
      )}
    </div>
  );
});

// CMP-005 Select and dropdown: the native select variant

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label: string;
  hideLabel?: boolean;
  size?: ControlSize;
  /** Places the label before the field on one line, for toolbars. */
  inline?: boolean;
}

export function Select({ label, hideLabel = false, size = 'md', inline = false, className, id, children, ...rest }: SelectProps) {
  const autoId = useDtId('select');
  const selectId = id ?? autoId;
  return (
    <div className={cx('dt--field', inline && 'dt--field--inline', className)}>
      <label className={cx('dt--label', hideLabel && 'dt--visually-hidden')} htmlFor={selectId}>
        {label}
      </label>
      <div className="dt--field__wrapper">
        <select id={selectId} className={cx('dt--select', `dt--size-${size}`)} {...rest}>
          {children}
        </select>
      </div>
    </div>
  );
}

// CMP-009 Search

export interface SearchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'value'> {
  /** Accessible name, such as "Search contracts". */
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  size?: ControlSize;
  /** Shows an icon button that opens the field, for toolbars. The field stays open while it has text. */
  expandable?: boolean;
}

export function Search({ label, value, onChange, size = 'md', className, placeholder, expandable = false, ...rest }: SearchProps) {
  const [inner, setInner] = useState('');
  const current = value ?? inner;
  const set = (v: string) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
  };
  const inputId = useDtId('search');
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  // Where focus goes after the field opens or closes.
  const focusNext = useRef<'field' | 'button' | null>(null);
  useEffect(() => {
    if (focusNext.current === 'field') input.current?.focus();
    if (focusNext.current === 'button') opener.current?.focus();
    focusNext.current = null;
  }, [expanded]);

  if (expandable && !expanded && !current) {
    return (
      <div className={className} role="search">
        <Button
          ref={opener}
          kind="ghost"
          size={size}
          icon={SearchIcon}
          hideLabel
          aria-expanded={false}
          disabled={rest.disabled}
          onClick={() => {
            focusNext.current = 'field';
            setExpanded(true);
          }}
        >
          {label}
        </Button>
      </div>
    );
  }
  // Clearing keeps an expandable field open, also when only its text had kept it open.
  const clear = () => {
    setExpanded(true);
    set('');
  };
  return (
    <div
      className={cx('dt--search', `dt--size-${size}`, className)}
      role="search"
      onBlur={(e) => {
        if (expandable && !current && !e.currentTarget.contains(e.relatedTarget)) setExpanded(false);
      }}
    >
      <label className="dt--visually-hidden" htmlFor={inputId}>
        {label}
      </label>
      <SearchIcon size={16} aria-hidden className="dt--search__icon" />
      <input
        ref={input}
        id={inputId}
        type="search"
        className="dt--search__input"
        placeholder={placeholder}
        value={current}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && current) {
            e.preventDefault();
            clear();
          } else if (e.key === 'Escape' && expandable) {
            e.preventDefault();
            focusNext.current = 'button';
            setExpanded(false);
          }
        }}
        {...rest}
      />
      {current && (
        <button
          type="button"
          className="dt--search__clear"
          aria-label="Clear search"
          onClick={() => {
            clear();
            input.current?.focus();
          }}
        >
          <X size={16} aria-hidden />
        </button>
      )}
    </div>
  );
}
