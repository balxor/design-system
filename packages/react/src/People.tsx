import { User } from '@balxor/icons';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useDismiss } from './Overlay';
import { cx, initials, useDtId } from './util';

// CMP-060 Avatar and person

export type AvatarSize = 'sm' | 'md' | 'lg';
export type AvatarColor = 'neutral' | 'purple' | 'gold';

export interface AvatarProps {
  /** Such as "Rina Hartono (sample)". Without a name, the avatar shows that nobody is assigned. */
  name?: string;
  /** Address of a photo. The initials show when there is none or when it does not load. */
  src?: string;
  size?: AvatarSize;
  /** Hides the avatar from assistive technology, for a place where the name is next to it. */
  decorative?: boolean;
  /** Fill behind the initials. Neutral is the default; purple and gold mark the signed in user or a featured person (FND-002). */
  color?: AvatarColor;
}

const UNASSIGNED = 'Unassigned';

export function Avatar({ name, src, size = 'md', decorative = false, color = 'neutral' }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  const letters = name ? initials(name) : '';
  return (
    <span
      className={cx('dt--avatar', `dt--avatar--${size}`, name && color !== 'neutral' && `dt--avatar--${color}`, !name && 'dt--avatar--unassigned')}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': name ?? UNASSIGNED })}
    >
      {name && src && !failed ? <img src={src} alt="" onError={() => setFailed(true)} /> : letters || <User size={size === 'lg' ? 24 : 16} aria-hidden />}
    </span>
  );
}

export interface PersonProps extends Omit<AvatarProps, 'decorative'> {
  /** A second line, such as the role or the team. */
  detail?: ReactNode;
  /** A link to the profile of the person. */
  href?: string;
}

/** An avatar with the name next to it. */
export function Person({ name, src, size = 'sm', detail, href, color }: PersonProps) {
  return (
    <span className="dt--person">
      <Avatar name={name} src={src} size={size} color={color} decorative />
      <span className="dt--person__text">
        {href && name ? (
          <a className="dt--link" href={href}>
            {name}
          </a>
        ) : (
          <span className={cx('dt--person__name', !name && 'dt--person__name--unassigned')}>{name ?? UNASSIGNED}</span>
        )}
        {detail && <span className="dt--person__detail">{detail}</span>}
      </span>
    </span>
  );
}

export interface AvatarGroupProps {
  /** Names the group, such as "Assigned to incident 1042". */
  label: string;
  people: { name: string; src?: string; detail?: ReactNode }[];
  /** Number of avatars before the button that lists everyone. */
  max?: number;
  size?: AvatarSize;
}

/** Several people in a small space. The button at the end opens a list of everyone. */
export function AvatarGroup({ label, people, max = 3, size = 'sm' }: AvatarGroupProps) {
  const id = useDtId('avatars');
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) button.current?.focus();
  };
  useDismiss(open, close, [button, box]);
  const rest = people.length - max;
  return (
    <span className="dt--avatar-group" role="group" aria-label={label} onKeyDown={(e) => e.key === 'Escape' && open && (e.stopPropagation(), close(true))}>
      {people.slice(0, rest > 0 ? max : undefined).map((p, i) => (
        <Avatar key={i} name={p.name} src={p.src} size={size} />
      ))}
      {rest > 0 && (
        <button ref={button} type="button" className={cx('dt--avatar', `dt--avatar--${size}`, 'dt--avatar-group__more')} aria-label={`${rest} more, show all ${people.length}`} aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}>
          +{rest}
        </button>
      )}
      {open && (
        <div ref={box} id={id} className="dt--floating dt--avatar-group__list">
          <ul aria-label={label}>
            {people.map((p, i) => (
              <li key={i}>
                <Person name={p.name} src={p.src} detail={p.detail} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </span>
  );
}
