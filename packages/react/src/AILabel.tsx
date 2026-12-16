import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx, useDtId } from './util';

// CMP-026 AI label. Transparency rules: PAT-003.

export interface AILabelProps {
  /** What the AI did, its sources and the AI notice. */
  children: ReactNode;
  size?: 'sm' | 'md';
}

export function AILabel({ children, size = 'sm' }: AILabelProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const popId = useDtId('ai-explanation');

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  return (
    <span className="dt--ai-label-wrap" ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        className={cx('dt--ai-label', `dt--ai-label--${size}`)}
        aria-label="AI explanation"
        aria-expanded={open}
        aria-controls={popId}
        onClick={() => setOpen((o) => !o)}
      >
        AI
      </button>
      {open && (
        <div
          id={popId}
          className="dt--ai-label__popover"
          role="region"
          aria-label="AI explanation"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              buttonRef.current?.focus();
            }
          }}
        >
          {children}
        </div>
      )}
    </span>
  );
}
