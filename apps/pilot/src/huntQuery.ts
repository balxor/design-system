import { preview_tokenizeQuery as tokenizeQuery, type QueryField } from '@balxor/react';

// Pilot: evaluates a hunt query from the query editor (CMP-045) against one record.
// Conditions next to each other mean AND. NOT binds tightest, then AND, then OR.

type Record = { [field: string]: string };

export function matchesQuery(query: string, fields: QueryField[], record: Record): boolean {
  const tokens = tokenizeQuery(query, fields).filter((t) => t.kind !== 'space');
  let i = 0;
  const unquote = (s: string) => s.replace(/^"|"$/g, '').toLowerCase();
  const all = Object.values(record).join(' ').toLowerCase();

  const atom = (): boolean => {
    const t = tokens[i++];
    if (!t) return true;
    if (t.kind === 'paren' && t.text === '(') {
      const v = or();
      i += 1;
      return v;
    }
    if (t.kind === 'field') {
      const value = tokens[i]?.kind === 'value' ? unquote(tokens[i++].text) : '';
      return (record[t.text.slice(0, -1)] ?? '').toLowerCase().includes(value);
    }
    return all.includes(unquote(t.text));
  };
  const not = (): boolean => {
    if (tokens[i]?.kind === 'operator' && tokens[i].text === 'NOT') {
      i += 1;
      return !not();
    }
    return atom();
  };
  const and = (): boolean => {
    let v = not();
    while (i < tokens.length && !(tokens[i].kind === 'operator' && tokens[i].text === 'OR') && tokens[i].text !== ')') {
      if (tokens[i].kind === 'operator' && tokens[i].text === 'AND') i += 1;
      v = not() && v;
    }
    return v;
  };
  const or = (): boolean => {
    let v = and();
    while (tokens[i]?.kind === 'operator' && tokens[i].text === 'OR') {
      i += 1;
      v = and() || v;
    }
    return v;
  };
  return tokens.length === 0 || or();
}
