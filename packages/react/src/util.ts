import { useId } from 'react';

export type ControlSize = 'sm' | 'md' | 'lg';

export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

/** A stable id, prefixed so that ids from DTrust components are easy to recognise. */
export const useDtId = (prefix: string) => `dt-${prefix}-${useId().replace(/:/g, '')}`;
