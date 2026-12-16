import { forwardRef, type ButtonHTMLAttributes, type ComponentType, type ReactNode } from 'react';
import { cx, type ControlSize } from './util';
import { InlineLoading } from './Loading';

// CMP-002 Button
export type ButtonKind = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'danger';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  kind?: ButtonKind;
  size?: ControlSize;
  /** Icon shown after the label, or alone when `hideLabel` is set. */
  icon?: ComponentType<{ size?: number; 'aria-hidden'?: boolean }>;
  /** Shows only the icon. The label becomes the accessible name and the tooltip. */
  hideLabel?: boolean;
  /** Replaces the label with inline loading and blocks further presses. */
  loading?: boolean;
  /** Text read and shown while loading, such as "Saving". */
  loadingText?: string;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { kind = 'primary', size = 'md', icon: Icon, hideLabel = false, loading = false, loadingText, className, children, onClick, disabled, ...rest },
  ref,
) {
  const label = typeof children === 'string' ? children : undefined;
  return (
    <button
      ref={ref}
      type="button"
      {...rest}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-label={hideLabel ? label : rest['aria-label']}
      onClick={loading ? (e) => e.preventDefault() : onClick}
      className={cx('dt--btn', `dt--btn--${kind}`, `dt--size-${size}`, hideLabel && 'dt--btn--icon-only', className)}
    >
      {loading ? (
        <InlineLoading status="active" description={loadingText ?? label ?? ''} />
      ) : (
        <>
          {!hideLabel && <span className="dt--btn__label">{children}</span>}
          {Icon && <Icon size={16} aria-hidden />}
          {hideLabel && (
            <span className="dt--tooltip" aria-hidden="true">
              {children}
            </span>
          )}
        </>
      )}
    </button>
  );
});
