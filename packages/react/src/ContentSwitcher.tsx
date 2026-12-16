import { useRef, type KeyboardEvent } from 'react';
import { cx, type ControlSize } from './util';

// CMP-011 Content switcher, the variant that changes a view or a setting: a group of buttons with aria-pressed.

export interface ContentSwitcherOption<T extends string> {
  value: T;
  label: string;
}

export interface ContentSwitcherProps<T extends string> {
  /** Accessible name of the group, such as "Agent level". */
  label: string;
  options: ContentSwitcherOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: ControlSize;
}

export function ContentSwitcher<T extends string>({ label, options, value, onChange, size = 'md' }: ContentSwitcherProps<T>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + options.length) % options.length;
    refs.current[next]?.focus();
  };
  return (
    <div className={cx('dt--content-switcher', `dt--size-${size}`)} role="group" aria-label={label}>
      {options.map((o, i) => {
        const selected = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            aria-pressed={selected}
            tabIndex={selected ? 0 : -1}
            className={cx('dt--content-switcher__segment', selected && 'dt--content-switcher__segment--selected')}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
