import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Check, Minus } from '@dtrust/icons';
import { cx, useDtId } from './util';

// Read-only and disabled behavior follows PAT-010.

interface MessageProps {
  helperText?: ReactNode;
  invalid?: boolean;
  invalidText?: string;
}

function Messages({ id, helperText, invalid, invalidText }: MessageProps & { id: string }) {
  return (
    <>
      {helperText && !(invalid && invalidText) && (
        <div className="dt--helper" id={`${id}-helper`}>
          {helperText}
        </div>
      )}
      {invalid && invalidText && (
        <div className="dt--error-text" id={`${id}-error`}>
          {invalidText}
        </div>
      )}
    </>
  );
}

const describedBy = (id: string, { helperText, invalid, invalidText }: MessageProps) =>
  invalid && invalidText ? `${id}-error` : helperText ? `${id}-helper` : undefined;

// CMP-006 Checkbox

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'>, MessageProps {
  label: ReactNode;
  /** Some, but not all, of the items this checkbox controls are selected. */
  indeterminate?: boolean;
  readOnly?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, indeterminate = false, readOnly = false, helperText, invalid = false, invalidText, className, id, onClick, ...rest },
  ref,
) {
  const autoId = useDtId('checkbox');
  const inputId = id ?? autoId;
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <div className={cx('dt--checkbox', invalid && 'dt--checkbox--invalid', readOnly && 'dt--checkbox--readonly', className)}>
      <label className="dt--checkbox__label" htmlFor={inputId}>
        <input
          ref={inner}
          id={inputId}
          type="checkbox"
          className="dt--visually-hidden dt--checkbox__input"
          aria-invalid={invalid || undefined}
          aria-readonly={readOnly || undefined}
          aria-describedby={describedBy(inputId, { helperText, invalid, invalidText })}
          onClick={(e) => {
            if (readOnly) e.preventDefault();
            onClick?.(e);
          }}
          {...rest}
        />
        <span className="dt--checkbox__box" aria-hidden>
          {indeterminate ? <Minus className="dt--checkbox__mark" /> : <Check className="dt--checkbox__mark" />}
        </span>
        <span className="dt--checkbox__text">{label}</span>
      </label>
      <Messages id={inputId} helperText={helperText} invalid={invalid} invalidText={invalidText} />
    </div>
  );
});

export interface CheckboxGroupProps extends MessageProps {
  legend: string;
  children: ReactNode;
  className?: string;
}

export function CheckboxGroup({ legend, children, helperText, invalid = false, invalidText, className }: CheckboxGroupProps) {
  const id = useDtId('checkbox-group');
  return (
    <fieldset className={cx('dt--selection-group', className)} aria-describedby={describedBy(id, { helperText, invalid, invalidText })}>
      <legend className="dt--label">{legend}</legend>
      <div className="dt--selection-group__options">{children}</div>
      <Messages id={id} helperText={helperText} invalid={invalid} invalidText={invalidText} />
    </fieldset>
  );
}

// CMP-007 Radio button

export interface RadioOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface RadioButtonGroupProps extends MessageProps {
  legend: string;
  /** Shared name of the radio inputs. Generated when not given. */
  name?: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  orientation?: 'vertical' | 'horizontal';
  disabled?: boolean;
  readOnly?: boolean;
  className?: string;
}

export function RadioButtonGroup({
  legend,
  name,
  options,
  value,
  defaultValue,
  onChange,
  orientation = 'vertical',
  disabled = false,
  readOnly = false,
  helperText,
  invalid = false,
  invalidText,
  className,
}: RadioButtonGroupProps) {
  const id = useDtId('radio-group');
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return (
    <fieldset
      className={cx('dt--selection-group', invalid && 'dt--selection-group--invalid', readOnly && 'dt--selection-group--readonly', className)}
      disabled={disabled}
      aria-describedby={describedBy(id, { helperText, invalid, invalidText })}
    >
      <legend className="dt--label">{legend}</legend>
      <div className={cx('dt--selection-group__options', orientation === 'horizontal' && 'dt--selection-group__options--horizontal')} role="radiogroup" aria-readonly={readOnly || undefined} aria-invalid={invalid || undefined}>
        {options.map((option) => {
          const optionId = `${id}-${option.value}`;
          return (
            <label key={option.value} className="dt--radio" htmlFor={optionId}>
              <input
                id={optionId}
                type="radio"
                name={name ?? id}
                value={option.value}
                className="dt--visually-hidden dt--radio__input"
                checked={current === option.value}
                disabled={option.disabled}
                onChange={() => {
                  if (readOnly) return;
                  if (value === undefined) setInner(option.value);
                  onChange?.(option.value);
                }}
              />
              <span className="dt--radio__circle" aria-hidden />
              <span className="dt--radio__text">{option.label}</span>
            </label>
          );
        })}
      </div>
      <Messages id={id} helperText={helperText} invalid={invalid} invalidText={invalidText} />
    </fieldset>
  );
}

// CMP-008 Toggle

export interface ToggleProps {
  /** Names the setting, not the state. */
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  size?: 'sm' | 'md';
  /** Shows "On" or "Off" next to the toggle. Hidden in the small size. */
  showStateText?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  className?: string;
  id?: string;
}

export function Toggle({ label, checked, defaultChecked = false, onChange, size = 'md', showStateText = true, disabled = false, readOnly = false, className, id }: ToggleProps) {
  const autoId = useDtId('toggle');
  const toggleId = id ?? autoId;
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  return (
    <div className={cx('dt--toggle', `dt--toggle--${size}`, readOnly && 'dt--toggle--readonly', className)}>
      <span className="dt--label" id={`${toggleId}-label`}>
        {label}
      </span>
      <span className="dt--toggle__row">
        <button
          id={toggleId}
          type="button"
          role="switch"
          className="dt--toggle__switch"
          aria-checked={on}
          aria-labelledby={`${toggleId}-label`}
          aria-readonly={readOnly || undefined}
          disabled={disabled}
          onClick={() => {
            if (readOnly) return;
            if (checked === undefined) setInner(!on);
            onChange?.(!on);
          }}
        >
          <span className="dt--toggle__handle" />
        </button>
        {showStateText && size === 'md' && (
          <span className="dt--toggle__state" aria-hidden>
            {on ? 'On' : 'Off'}
          </span>
        )}
      </span>
    </div>
  );
}
