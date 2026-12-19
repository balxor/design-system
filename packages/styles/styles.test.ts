// @vitest-environment node
import fs from 'node:fs';
import { describe, expect, it } from 'vitest';

// CON-003: component styles contain no hard-coded colors, spacing, type or motion values. Every value is a token.
const css = fs.readFileSync('packages/styles/src/components.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const tokensCss = fs.readFileSync('packages/tokens/dist/css/tokens.css', 'utf8');
const breakpoints = new Set([...tokensCss.matchAll(/--dt-breakpoint-[a-z]+: ([\d.]+rem);/g)].map((m) => m[1]));

describe('@balxor/styles', () => {
  it('uses no raw colors', () => {
    expect(css.match(/#[0-9a-f]{3,8}\b|\b(rgba?|hsla?)\(/gi) ?? []).toEqual([]);
  });

  it('uses no raw lengths or durations outside the allowed cases', () => {
    const problems: string[] = [];
    for (const rule of css.split('}')) {
      const media = rule.match(/@media (?:not all and )?\(max-width: ([\d.]+rem)\)/);
      // Custom properties cannot be used in media queries, so a media query repeats a breakpoint token value.
      if (media && !breakpoints.has(media[1])) problems.push(`media query ${media[1]} is not a breakpoint token`);
      const body = rule.replace(/@media[^{]*\{/, '');
      const visuallyHidden = body.includes('.dt--visually-hidden');
      for (const m of body.matchAll(/(?<![\w-])(\d*\.?\d+)(px|rem|em|ms|s)\b/g)) {
        if (visuallyHidden && m[0] === '1px') continue; // The standard visually hidden technique.
        problems.push(m[0]);
      }
    }
    expect(problems).toEqual([]);
  });

  it('uses only tokens that exist', () => {
    const defined = new Set([...tokensCss.matchAll(/(--dt-[a-z0-9-]+):/g)].map((m) => m[1]));
    defined.add('--dt-control-height'); // Set by the size classes in this file.
    defined.add('--dt-toggle-height').add('--dt-toggle-width'); // Set by the toggle size classes in this file.
    for (const part of ['days', 'day', 'name', 'dates']) defined.add(`--dt-schedule-${part}`); // Set by the schedule classes and its React component.
    const used = [...new Set([...css.matchAll(/var\((--dt-[a-z0-9-]+)\)/g)].map((m) => m[1]))];
    expect(used.filter((u) => !defined.has(u))).toEqual([]);
  });
});
