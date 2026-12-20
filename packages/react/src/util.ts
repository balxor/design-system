import { useId } from 'react';

export type ControlSize = 'sm' | 'md' | 'lg';

export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

/** A stable id, prefixed so that ids from DTrust components are easy to recognise. */
export const useDtId = (prefix: string) => `dt-${prefix}-${useId().replace(/:/g, '')}`;

/** The first letters of the first two words of a name. Text in brackets, such as "(sample)", is left out. */
export const initials = (name: string) =>
  name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
