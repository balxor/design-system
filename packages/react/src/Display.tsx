import { useState, type ReactNode } from 'react';
import { ArrowRight, Check, ChevronDown, CircleArrowDown, CircleCheck, CircleX, Diamond, Info, OctagonAlert, TriangleAlert, X } from '@balxor/icons';
import { cx, useDtId } from './util';

// CMP-018 Tag: categories and filter values only. Status uses StatusIndicator (QA-003 DQ-23).

export type TagColor = 'gray' | 'cool-gray' | 'warm-gray' | 'red' | 'magenta' | 'purple' | 'blue' | 'cyan' | 'teal' | 'green' | 'gold';

export interface TagProps {
  color?: TagColor;
  size?: 'md' | 'lg';
  children: string;
  /** Makes the tag dismissible. The button is named "Remove filter: <label>". */
  onDismiss?: () => void;
}

export function Tag({ color = 'gray', size = 'md', children, onDismiss }: TagProps) {
  const cls = cx('dt--tag', `dt--tag--${color}`, `dt--tag--${size}`);
  if (!onDismiss) return <span className={cls}>{children}</span>;
  return (
    <span className={cx(cls, 'dt--tag--dismissible')}>
      <span className="dt--tag__label">{children}</span>
      <button
        type="button"
        className="dt--tag__close"
        aria-label={`Remove filter: ${children}`}
        onClick={onDismiss}
        onKeyDown={(e) => {
          if (e.key === 'Delete' || e.key === 'Backspace') onDismiss();
        }}
      >
        <X size={16} aria-hidden />
      </button>
    </span>
  );
}

export interface SelectableTagProps {
  children: string;
  selected: boolean;
  onChange: (selected: boolean) => void;
  size?: 'md' | 'lg';
  disabled?: boolean;
}

/** A filter the user turns on and off. */
export function SelectableTag({ children, selected, onChange, size = 'md', disabled = false }: SelectableTagProps) {
  return (
    <button type="button" className={cx('dt--tag', 'dt--tag--selectable', `dt--tag--${size}`)} aria-pressed={selected} disabled={disabled} onClick={() => onChange(!selected)}>
      {children}
    </button>
  );
}

// CMP-027 Status indicator

export type StatusKind = 'error' | 'warning' | 'success' | 'info' | 'neutral';

const STATUS_ICON = { error: CircleX, warning: TriangleAlert, success: CircleCheck, info: Info } as const;

export interface StatusIndicatorProps {
  kind: StatusKind;
  /** The status in words. The color and the icon repeat it; they never carry it alone (QA-001). */
  children: string;
}

export function StatusIndicator({ kind, children }: StatusIndicatorProps) {
  const Icon = kind === 'neutral' ? null : STATUS_ICON[kind];
  return (
    <span className={cx('dt--status', `dt--status--${kind}`)}>
      {Icon ? <Icon size={16} aria-hidden className="dt--status__icon" /> : <span className="dt--status__dot" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}

// CMP-027 Status indicator, severity variant: four levels, each with its own shape and color (GOV-004 DEC-037)

export type SeverityLevel = 'critical' | 'high' | 'medium' | 'low';

const SEVERITY = {
  critical: { icon: OctagonAlert, label: 'Critical' },
  high: { icon: TriangleAlert, label: 'High' },
  medium: { icon: Diamond, label: 'Medium' },
  low: { icon: CircleArrowDown, label: 'Low' },
} as const;

export interface SeverityIndicatorProps {
  level: SeverityLevel;
  /** Replaces the default label, for example "Critical severity". The label always names the level. */
  children?: string;
}

export function SeverityIndicator({ level, children }: SeverityIndicatorProps) {
  const { icon: Icon, label } = SEVERITY[level];
  return (
    <span className={cx('dt--status', `dt--severity--${level}`)}>
      <Icon size={16} aria-hidden className="dt--status__icon" />
      <span>{children ?? label}</span>
    </span>
  );
}

// CMP-019 Tile

export interface TileProps {
  title?: ReactNode;
  /** Heading level of the title, so the page keeps its outline (QA-001). */
  headingLevel?: 2 | 3 | 4;
  children: ReactNode;
  className?: string;
  'aria-busy'?: boolean;
}

export function Tile({ title, headingLevel = 3, children, className, ...rest }: TileProps) {
  const H = `h${headingLevel}` as const;
  return (
    <section className={cx('dt--tile', className)} aria-busy={rest['aria-busy'] || undefined}>
      {title && <H className="dt--tile__title">{title}</H>}
      {children}
    </section>
  );
}

export interface ClickableTileProps {
  title: string;
  headingLevel?: 2 | 3 | 4;
  href: string;
  /** Text under the title. It holds no links or buttons, because the whole tile is one link. */
  children?: ReactNode;
  disabled?: boolean;
  className?: string;
}

/** A tile that is one link. */
export function ClickableTile({ title, headingLevel = 3, href, children, disabled = false, className }: ClickableTileProps) {
  const H = `h${headingLevel}` as const;
  return (
    <a className={cx('dt--tile', 'dt--tile--clickable', className)} href={disabled ? undefined : href} role={disabled ? 'link' : undefined} aria-disabled={disabled || undefined}>
      <H className="dt--tile__title">{title}</H>
      {children}
      <ArrowRight size={16} aria-hidden className="dt--tile__arrow" />
    </a>
  );
}

export interface TileOption<T extends string> {
  value: T;
  title: string;
  /** Text under the title. It holds no links or buttons. */
  description?: ReactNode;
  disabled?: boolean;
}

interface TileGroupBase<T extends string> {
  /** The question or the name of the group. */
  legend: string;
  options: TileOption<T>[];
  helperText?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export type TileGroupProps<T extends string> = TileGroupBase<T> &
  ({ multiple?: false; value: T | null; onChange: (value: T) => void } | { multiple: true; value: T[]; onChange: (value: T[]) => void });

/** Selectable tiles: radio buttons when one option is chosen, checkboxes when several can be. */
export function TileGroup<T extends string>(props: TileGroupProps<T>) {
  const { legend, options, helperText, disabled = false, className } = props;
  const id = useDtId('tile-group');
  const isSelected = (v: T) => (props.multiple ? props.value.includes(v) : props.value === v);
  const toggle = (v: T) => {
    if (!props.multiple) props.onChange(v);
    else props.onChange(props.value.includes(v) ? props.value.filter((x) => x !== v) : [...props.value, v]);
  };
  return (
    <fieldset className={cx('dt--selection-group', 'dt--tile-group', className)} disabled={disabled} aria-describedby={helperText ? `${id}-helper` : undefined}>
      <legend className="dt--label">{legend}</legend>
      <div className="dt--tile-group__tiles">
        {options.map((o, i) => (
          <label key={o.value} className="dt--tile dt--tile--selectable">
            <input
              type={props.multiple ? 'checkbox' : 'radio'}
              className={cx('dt--visually-hidden', props.multiple ? 'dt--checkbox__input' : 'dt--radio__input')}
              name={id}
              value={o.value}
              checked={isSelected(o.value)}
              disabled={o.disabled}
              aria-labelledby={`${id}-${i}-title`}
              aria-describedby={o.description ? `${id}-${i}-text` : undefined}
              onChange={() => toggle(o.value)}
            />
            {props.multiple ? (
              <span className="dt--checkbox__box" aria-hidden="true">
                <Check size={14} aria-hidden className="dt--checkbox__mark" />
              </span>
            ) : (
              <span className="dt--radio__circle" aria-hidden="true" />
            )}
            <span className="dt--tile__body">
              <span className="dt--tile__title" id={`${id}-${i}-title`}>
                {o.title}
              </span>
              {o.description && <span id={`${id}-${i}-text`}>{o.description}</span>}
            </span>
          </label>
        ))}
      </div>
      {helperText && (
        <div className="dt--helper" id={`${id}-helper`}>
          {helperText}
        </div>
      )}
    </fieldset>
  );
}

export interface ExpandableTileProps {
  title: string;
  headingLevel?: 2 | 3 | 4;
  /** Content that is always visible. */
  children?: ReactNode;
  /** Content that the user opens. */
  details: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

/** A tile whose title opens more content. */
export function ExpandableTile({ title, headingLevel = 3, children, details, defaultOpen = false, className }: ExpandableTileProps) {
  const H = `h${headingLevel}` as const;
  const id = useDtId('tile');
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className={cx('dt--tile', 'dt--tile--expandable', className)}>
      <H className="dt--tile__title">
        <button type="button" className="dt--tile__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {title}
          <ChevronDown size={16} aria-hidden className="dt--tile__chevron" />
        </button>
      </H>
      {children}
      <div id={id} className="dt--tile__details" hidden={!open}>
        {details}
      </div>
    </section>
  );
}

/**
 * A key figure inside a tile, with its label (FND-005 figure tokens).
 * Leave out `value` when the figure cannot be shown; the tile then says so in body text.
 */
export function KeyFigure({ label, value, loading = false, unavailableText = 'Not available' }: { label: string; value?: ReactNode; loading?: boolean; unavailableText?: string }) {
  return (
    <div className="dt--key-figure">
      <div className="dt--key-figure__label">{label}</div>
      {loading ? (
        <div className="dt--key-figure__value">
          <span className="dt--skeleton dt--skeleton--figure" aria-hidden="true" />
        </div>
      ) : value === undefined ? (
        <div className="dt--key-figure__unavailable">{unavailableText}</div>
      ) : (
        <div className="dt--key-figure__value">{value}</div>
      )}
    </div>
  );
}
