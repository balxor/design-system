import { Check, ChevronDown, X } from '@balxor/icons';
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Button } from './Button';
import { ProgressBar } from './Loading';
import { cx, useDtId } from './util';

// CMP-064 Setup checklist

export interface SetupStep {
  id: string;
  /** The action, such as "Connect a log source". */
  title: string;
  done: boolean;
  description?: ReactNode;
  /** A button or a link that starts the step. */
  action?: ReactNode;
  /** Expected time, such as "About 5 minutes". */
  duration?: string;
}

export interface SetupChecklistProps {
  /** What is ready when every step is done, such as "Set up threat detection". */
  title: string;
  steps: SetupStep[];
  description?: ReactNode;
  /** Adds a button that hides the checklist. The product remembers it and offers the checklist again from its help menu (PAT-004). */
  onDismiss?: () => void;
  /** Shown when every step is done. */
  completeText?: ReactNode;
  headingLevel?: 2 | 3;
}

export function SetupChecklist({ title, steps, description, onDismiss, completeText = 'Every step is complete.', headingLevel = 2 }: SetupChecklistProps) {
  const id = useDtId('checklist');
  const Heading = `h${headingLevel}` as const;
  const done = steps.filter((s) => s.done).length;
  const next = steps.find((s) => !s.done)?.id ?? null;
  // The next step is open until the user opens another one, and again when a step is completed.
  const [chosen, setChosen] = useState<{ step: string | null; at: number } | null>(null);
  const open = chosen && chosen.at === done ? chosen.step : next;
  return (
    <section className="dt--checklist" aria-labelledby={`${id}-title`}>
      <div className="dt--checklist__header">
        <div>
          <Heading id={`${id}-title`} className="dt--checklist__title">
            {title}
          </Heading>
          {description && <p className="dt--checklist__description">{description}</p>}
        </div>
        {onDismiss && (
          <button type="button" className="dt--checklist__dismiss" aria-label={`Hide ${title}`} onClick={onDismiss}>
            <X size={16} aria-hidden />
          </button>
        )}
      </div>
      <ProgressBar label={`${done} of ${steps.length} steps complete`} value={done} max={steps.length} />
      {done === steps.length && (
        <p className="dt--checklist__complete" role="status">
          {completeText}
        </p>
      )}
      <ol className="dt--checklist__steps">
        {steps.map((s, i) => {
          const isOpen = open === s.id;
          const hasDetails = !!(s.description || s.action);
          const head = (
            <>
              <span className={cx('dt--checklist__marker', s.done && 'dt--checklist__marker--done')} aria-hidden>
                {s.done ? <Check size={16} aria-hidden /> : i + 1}
              </span>
              <span className="dt--checklist__step-title">
                {s.title}
                <span className="dt--visually-hidden">{s.done ? ', complete' : ', not complete'}</span>
              </span>
              {s.duration && !s.done && <span className="dt--checklist__duration">{s.duration}</span>}
            </>
          );
          return (
            <li key={s.id} className="dt--checklist__step">
              {hasDetails ? (
                <button type="button" className="dt--checklist__toggle" aria-expanded={isOpen} aria-controls={`${id}-${s.id}`} onClick={() => setChosen({ step: isOpen ? null : s.id, at: done })}>
                  {head}
                  <ChevronDown size={16} aria-hidden className="dt--checklist__chevron" />
                </button>
              ) : (
                <div className="dt--checklist__toggle">{head}</div>
              )}
              {hasDetails && (
                <div id={`${id}-${s.id}`} className="dt--checklist__details" hidden={!isOpen}>
                  {s.description && <div>{s.description}</div>}
                  {s.action}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

// CMP-065 Guided tip

export interface GuidedTipStep {
  /** The id of the element that the tip describes. The tip stands next to it and does not cover it. */
  target: string;
  title: string;
  /** One or two sentences: what the user can do here. */
  text: ReactNode;
}

export interface GuidedTipProps {
  open: boolean;
  steps: GuidedTipStep[];
  /** Called when the user closes the tips, or finishes the last one. The product does not show them again by itself (PAT-004). */
  onClose: (reason: 'done' | 'dismissed') => void;
  /** Controls the step from outside, starting at 0. */
  step?: number;
  onStepChange?: (step: number) => void;
}

interface Placement {
  box: { left: number; top: number };
  /** The marked area. Missing when the element is not on the page. */
  mark?: { left: number; top: number; width: number; height: number };
}

const GAP = 8;

export function GuidedTip({ open, steps, onClose, step, onStepChange }: GuidedTipProps) {
  const id = useDtId('guided-tip');
  const [inner, setInner] = useState(0);
  const at = Math.min(step ?? inner, steps.length - 1);
  const current = steps[at];
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [place, setPlace] = useState<Placement | null>(null);

  useEffect(() => {
    if (!open) return;
    setInner(0);
    opener.current = document.activeElement as HTMLElement | null;
    return () => opener.current?.focus();
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !current) return;
    const target = document.getElementById(current.target);
    target?.scrollIntoView?.({ block: 'center', inline: 'nearest' });
    const update = () => {
      const tip = box.current;
      if (!tip) return;
      const { offsetWidth: w, offsetHeight: h } = tip;
      const r = target?.getBoundingClientRect();
      const right = document.documentElement.clientWidth - w - GAP;
      const bottom = window.innerHeight - h - GAP;
      if (!r || !target?.isConnected) return setPlace({ box: { left: Math.max(GAP, right), top: Math.max(GAP, bottom) } });
      const within = (v: number, max: number) => Math.max(GAP, Math.min(v, max));
      const mark = { left: r.left, top: r.top, width: r.width, height: r.height };
      // Below the element, else above it, else beside it, where there is room.
      let pos = { left: within(r.left, right), top: r.bottom + GAP };
      if (pos.top > bottom) pos = { left: pos.left, top: r.top - h - GAP };
      if (pos.top < GAP) pos = { left: r.right + GAP <= right ? r.right + GAP : within(r.left - w - GAP, right), top: within(r.top, bottom) };
      setPlace({ box: pos, mark });
    };
    update();
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    if (target) ro?.observe(target);
    if (box.current) ro?.observe(box.current);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
      ro?.disconnect();
    };
  }, [open, current?.target]);

  // Every step is a new dialog, so focus moves to it and its title and text are read.
  useEffect(() => {
    if (open) box.current?.focus({ preventScroll: true });
  }, [open, at]);

  if (!open || !current) return null;
  const go = (to: number) => {
    if (step === undefined) setInner(to);
    onStepChange?.(to);
  };
  const last = at === steps.length - 1;
  return createPortal(
    <>
      {place?.mark && (
        <div className="dt--guided-tip__mark" aria-hidden style={{ left: place.mark.left, top: place.mark.top, inlineSize: place.mark.width, blockSize: place.mark.height }} />
      )}
      <div
        key={at}
        ref={box}
        role="dialog"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-text`}
        tabIndex={-1}
        className="dt--guided-tip"
        style={place ? place.box : { visibility: 'hidden' }}
        onKeyDown={(e) => {
          if (e.key !== 'Escape') return;
          e.stopPropagation();
          onClose('dismissed');
        }}
      >
        <div className="dt--guided-tip__header">
          <h2 id={`${id}-title`} className="dt--guided-tip__title">
            {current.title}
          </h2>
          <button type="button" className="dt--guided-tip__close" aria-label="Close tips" onClick={() => onClose('dismissed')}>
            <X size={16} aria-hidden />
          </button>
        </div>
        <div id={`${id}-text`} className="dt--guided-tip__text">
          {current.text}
        </div>
        <div className="dt--guided-tip__footer">
          {steps.length > 1 && (
            <span className="dt--guided-tip__count">
              {at + 1} of {steps.length}
            </span>
          )}
          {at > 0 && (
            <Button kind="ghost" size="sm" onClick={() => go(at - 1)}>
              Back
            </Button>
          )}
          <Button size="sm" onClick={() => (last ? onClose('done') : go(at + 1))}>
            {last ? 'Done' : 'Next'}
          </Button>
        </div>
      </div>
    </>,
    document.body,
  );
}
