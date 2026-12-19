import { forwardRef, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react';
import { X, CircleX, Search as SearchIcon } from '@balxor/icons';
import { cx, useDtId, type ControlSize } from './util';

// CMP-004 Text input

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  helperText?: ReactNode;
  invalid?: boolean;
  invalidText?: string;
  size?: ControlSize;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { label, helperText, invalid = false, invalidText, size = 'md', className, id, ...rest },
  ref,
) {
  const autoId = useDtId('input');
  const inputId = id ?? autoId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const describedBy = [helperText && helperId, invalid && invalidText && errorId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={cx('dt--field', invalid && 'dt--field--invalid', className)}>
      <label className="dt--label" htmlFor={inputId}>
        {label}
      </label>
      <div className="dt--field__wrapper">
        <input
          ref={ref}
          id={inputId}
          className={cx('dt--input', `dt--size-${size}`)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          {...rest}
        />
        {invalid && <CircleX size={16} aria-hidden className="dt--field__icon" />}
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
}

export function Search({ label, value, onChange, size = 'md', className, placeholder, ...rest }: SearchProps) {
  const [inner, setInner] = useState('');
  const current = value ?? inner;
  const set = (v: string) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
  };
  const inputId = useDtId('search');
  return (
    <div className={cx('dt--search', `dt--size-${size}`, className)} role="search">
      <label className="dt--visually-hidden" htmlFor={inputId}>
        {label}
      </label>
      <SearchIcon size={16} aria-hidden className="dt--search__icon" />
      <input
        id={inputId}
        type="search"
        className="dt--search__input"
        placeholder={placeholder}
        value={current}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && current) {
            e.preventDefault();
            set('');
          }
        }}
        {...rest}
      />
      {current && (
        <button type="button" className="dt--search__clear" aria-label="Clear search" onClick={() => set('')}>
          <X size={16} aria-hidden />
        </button>
      )}
    </div>
  );
}
