import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { CircleCheck, CircleX, Info, TriangleAlert, X } from '@dtrust/icons';
import { cx, useDtId } from './util';
import type { NotificationKind } from './Notification';

// CMP-015 toast notification, CMP-004 text area and CMP-051 slider.

// CMP-015 Notification, toast variant

const ICON = { error: CircleX, warning: TriangleAlert, success: CircleCheck, info: Info } as const;
const KIND_NAME = { error: 'Error', warning: 'Warning', success: 'Success', info: 'Information' } as const;

export interface ToastOptions {
  kind: NotificationKind;
  /** States the result, such as "Maintenance started on 2 hosts". */
  title: string;
  body?: ReactNode;
  /** Shown as small text, such as the time. */
  caption?: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Milliseconds before the toast closes. A toast with an action, and an error, stays until it is closed. */
  timeout?: number;
}

interface Toast extends ToastOptions {
  id: string;
}

interface ToastApi {
  show: (toast: ToastOptions) => string;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

/** Shows toasts at the top end of the screen, below the header. Wrap the page once. */
export function ToastProvider({ children, max = 3 }: { children: ReactNode; max?: number }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [polite, setPolite] = useState('');
  const [assertive, setAssertive] = useState('');
  const [paused, setPaused] = useState(false);
  const count = useRef(0);
  const dismiss = useCallback((id: string) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const show = useCallback(
    (toast: ToastOptions) => {
      count.current += 1;
      const id = `toast-${count.current}`;
      setToasts((t) => [...t, { ...toast, id }].slice(-max));
      const text = `${KIND_NAME[toast.kind]}: ${toast.title}${typeof toast.body === 'string' ? `. ${toast.body}` : ''}`;
      if (toast.kind === 'error') setAssertive(text);
      else setPolite(text);
      return id;
    },
    [max],
  );
  return (
    <ToastContext.Provider value={{ show, dismiss }}>
      {children}
      <section
        className="dt--toast-region"
        aria-label="Notifications"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
        }}
      >
        {toasts.length > 0 && (
          <ol className="dt--toast-list">
            {toasts.map((t) => (
              <ToastItem key={t.id} toast={t} paused={paused} onClose={() => dismiss(t.id)} />
            ))}
          </ol>
        )}
        <div className="dt--visually-hidden" role="status">
          {polite}
        </div>
        <div className="dt--visually-hidden" role="alert">
          {assertive}
        </div>
      </section>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, paused, onClose }: { toast: Toast; paused: boolean; onClose: () => void }) {
  const Icon = ICON[toast.kind];
  const sticky = toast.kind === 'error' || !!toast.actionLabel;
  const left = useRef(toast.timeout ?? 5000);
  useEffect(() => {
    if (sticky || paused) return;
    const start = Date.now();
    const timer = window.setTimeout(onClose, left.current);
    return () => {
      window.clearTimeout(timer);
      left.current -= Date.now() - start;
    };
  }, [sticky, paused]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <li
      className={cx('dt--notification', 'dt--toast', `dt--notification--${toast.kind}`)}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          onClose();
        }
      }}
    >
      <Icon size={20} className="dt--notification__icon" aria-label={KIND_NAME[toast.kind]} role="img" />
      <div className="dt--toast__text">
        <span className="dt--notification__title">{toast.title}</span>
        {toast.body && <span className="dt--toast__body">{toast.body}</span>}
        {toast.caption && <span className="dt--toast__caption">{toast.caption}</span>}
        {toast.actionLabel && toast.onAction && (
          <button
            type="button"
            className="dt--notification__action dt--toast__action"
            onClick={() => {
              toast.onAction?.();
              onClose();
            }}
          >
            {toast.actionLabel}
          </button>
        )}
      </div>
      <button type="button" className="dt--notification__close" aria-label={`Close notification: ${toast.title}`} onClick={onClose}>
        <X size={20} aria-hidden />
      </button>
    </li>
  );
}

/** Shows a toast from anywhere inside ToastProvider. */
export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error('useToast needs a ToastProvider around the page.');
  return api;
}

// CMP-004 Text input, text area variant

export interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange'> {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  helperText?: ReactNode;
  invalid?: boolean;
  invalidText?: string;
  /** Shows a character count against this limit. */
  maxCount?: number;
}

export function TextArea({ label, value, onChange, helperText, invalid = false, invalidText, maxCount, className, id, defaultValue, ...rest }: TextAreaProps) {
  const autoId = useDtId('textarea');
  const inputId = id ?? autoId;
  const [inner, setInner] = useState(String(defaultValue ?? ''));
  const text = value ?? inner;
  const over = maxCount !== undefined && text.length > maxCount;
  const showInvalid = invalid || over;
  const errorText = over ? `Use ${maxCount} characters or fewer. Remove ${text.length - maxCount!}.` : invalidText;
  const left = maxCount === undefined ? undefined : maxCount - text.length;
  const describedBy = [helperText && `${inputId}-helper`, maxCount !== undefined && `${inputId}-count`, showInvalid && errorText && `${inputId}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className={cx('dt--field', 'dt--textarea-field', showInvalid && 'dt--field--invalid', className)}>
      <div className="dt--textarea-field__top">
        <label className="dt--label" htmlFor={inputId}>
          {label}
        </label>
        {maxCount !== undefined && (
          <span className="dt--label dt--textarea-field__count" id={`${inputId}-count`}>
            <span aria-hidden>
              {text.length}/{maxCount}
            </span>
            <span className="dt--visually-hidden">{`Up to ${maxCount} characters`}</span>
          </span>
        )}
      </div>
      <textarea
        id={inputId}
        className="dt--input dt--textarea"
        value={text}
        aria-invalid={showInvalid || undefined}
        aria-describedby={describedBy}
        onChange={(e) => {
          if (value === undefined) setInner(e.target.value);
          onChange?.(e.target.value);
        }}
        {...rest}
      />
      {helperText && (
        <div className="dt--helper" id={`${inputId}-helper`}>
          {helperText}
        </div>
      )}
      {showInvalid && errorText && (
        <div className="dt--error-text" id={`${inputId}-error`}>
          {errorText}
        </div>
      )}
      {maxCount !== undefined && (
        <div className="dt--visually-hidden" aria-live="polite">
          {left !== undefined && left >= 0 && left <= Math.max(10, Math.round(maxCount * 0.1)) ? `${left} characters left` : ''}
        </div>
      )}
    </div>
  );
}

// CMP-051 Slider

export interface SliderProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Writes a value for people, such as "70%". Used for the labels and read by screen readers. */
  formatValue?: (value: number) => string;
  helperText?: ReactNode;
  disabled?: boolean;
  /** Hides the number field. Leave it shown when the exact value matters. */
  hideInput?: boolean;
}

export function Slider({ label, min, max, step = 1, value, defaultValue, onChange, formatValue = String, helperText, disabled = false, hideInput = false }: SliderProps) {
  const id = useDtId('slider');
  const [inner, setInner] = useState(defaultValue ?? min);
  const current = value ?? inner;
  const [draft, setDraft] = useState<string | null>(null);
  const set = (v: number) => {
    const clamped = Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min));
    if (value === undefined) setInner(clamped);
    onChange?.(clamped);
  };
  const draftNumber = draft === null ? null : Number(draft);
  const invalid = draft !== null && (draft.trim() === '' || Number.isNaN(draftNumber) || draftNumber! < min || draftNumber! > max);
  const pct = ((current - min) / (max - min)) * 100;
  return (
    <div className={cx('dt--slider', disabled && 'dt--slider--disabled', invalid && 'dt--field--invalid')}>
      <span className="dt--label" id={`${id}-label`}>
        {label}
      </span>
      <div className="dt--slider__row">
        <span className="dt--slider__limit" aria-hidden>
          {formatValue(min)}
        </span>
        <input
          type="range"
          className="dt--slider__range"
          style={{ '--slider-fill': `${pct}%` } as CSSProperties}
          min={min}
          max={max}
          step={step}
          value={current}
          disabled={disabled}
          aria-labelledby={`${id}-label`}
          aria-describedby={helperText ? `${id}-helper` : undefined}
          aria-valuetext={formatValue(current)}
          onChange={(e) => {
            setDraft(null);
            set(Number(e.target.value));
          }}
        />
        <span className="dt--slider__limit" aria-hidden>
          {formatValue(max)}
        </span>
        {!hideInput && (
          <input
            type="number"
            className="dt--input dt--slider__input"
            min={min}
            max={max}
            step={step}
            value={draft ?? String(current)}
            disabled={disabled}
            aria-labelledby={`${id}-label`}
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? `${id}-error` : undefined}
            onChange={(e) => {
              setDraft(e.target.value);
              const n = Number(e.target.value);
              if (e.target.value.trim() !== '' && !Number.isNaN(n) && n >= min && n <= max) set(n);
            }}
            onBlur={() => {
              if (!invalid) setDraft(null);
            }}
          />
        )}
      </div>
      {helperText && (
        <div className="dt--helper" id={`${id}-helper`}>
          {helperText}
        </div>
      )}
      {invalid && (
        <div className="dt--error-text" id={`${id}-error`}>
          {`Enter a value from ${formatValue(min)} to ${formatValue(max)}.`}
        </div>
      )}
    </div>
  );
}
