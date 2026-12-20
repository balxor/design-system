import { Plus, Trash2 } from '@balxor/icons';
import { useEffect, useRef, type ReactNode } from 'react';
import { Button } from './Button';
import { Dropdown, MultiSelect } from './Combo';
import { NumberInput } from './Entry';
import { Select, TextInput } from './Fields';
import { cx, useDtId } from './util';

// CMP-058 Condition builder

export interface ConditionField {
  id: string;
  label: string;
  type: 'text' | 'number' | 'select';
  /** The values of a field of type select. */
  options?: { value: string; label: string }[];
  /** Unit of a number, shown in the label of the value, such as "%". */
  unit?: string;
}

export type ConditionOperator = 'is' | 'is-not' | 'contains' | 'not-contains' | 'starts-with' | 'is-empty' | 'is-not-empty' | 'gt' | 'gte' | 'lt' | 'lte' | 'any-of' | 'none-of';

export interface Condition {
  id: string;
  field: string;
  operator: ConditionOperator;
  /** A list for "is any of" and "is none of". Null while the user has not entered a value. */
  value: string | number | string[] | null;
}

export interface ConditionGroup {
  id: string;
  /** All: every condition is true. Any: at least one is true. */
  match: 'all' | 'any';
  conditions: Array<Condition | ConditionGroup>;
}

const OPERATORS: Record<ConditionField['type'], [ConditionOperator, string][]> = {
  text: [
    ['contains', 'contains'],
    ['not-contains', 'does not contain'],
    ['is', 'is'],
    ['is-not', 'is not'],
    ['starts-with', 'starts with'],
    ['is-empty', 'is empty'],
    ['is-not-empty', 'is not empty'],
  ],
  number: [
    ['gt', 'is more than'],
    ['gte', 'is at least'],
    ['lt', 'is less than'],
    ['lte', 'is at most'],
    ['is', 'is'],
    ['is-not', 'is not'],
  ],
  select: [
    ['is', 'is'],
    ['is-not', 'is not'],
    ['any-of', 'is any of'],
    ['none-of', 'is none of'],
  ],
};

const isGroup = (c: Condition | ConditionGroup): c is ConditionGroup => 'conditions' in c;
const needsValue = (o: ConditionOperator) => o !== 'is-empty' && o !== 'is-not-empty';
const takesList = (o: ConditionOperator) => o === 'any-of' || o === 'none-of';
const isComplete = (c: Condition) => !needsValue(c.operator) || (Array.isArray(c.value) ? c.value.length > 0 : c.value !== null && String(c.value).trim() !== '');

/** Number of conditions without a value, also in inner groups. Zero means that the conditions can be saved. */
export function countIncomplete(group: ConditionGroup): number {
  return group.conditions.reduce((n, c) => n + (isGroup(c) ? countIncomplete(c) : isComplete(c) ? 0 : 1), 0);
}

/** The conditions as one sentence, for a summary or a read-only view. */
export function describeConditions(group: ConditionGroup, fields: ConditionField[]): string {
  const describe = (c: Condition) => {
    const field = fields.find((f) => f.id === c.field);
    const type = field?.type ?? 'text';
    const operator = OPERATORS[type].find(([o]) => o === c.operator)?.[1] ?? c.operator;
    const name = (v: string | number) => {
      if (type === 'number') return `${v}${field?.unit ? (field.unit === '%' ? '%' : ` ${field.unit}`) : ''}`;
      return type === 'select' ? (field?.options?.find((o) => o.value === v)?.label ?? String(v)) : `"${v}"`;
    };
    const subject = `${field?.label ?? c.field} ${operator}`;
    if (!needsValue(c.operator)) return subject;
    return isComplete(c) ? `${subject} ${(Array.isArray(c.value) ? c.value : [c.value!]).map(name).join(', ')}` : `${subject} (no value)`;
  };
  return group.conditions
    .map((c) => {
      if (!isGroup(c)) return describe(c);
      const inner = describeConditions(c, fields);
      return c.conditions.length > 1 ? `(${inner})` : inner;
    })
    .filter(Boolean)
    .join(group.match === 'all' ? ' and ' : ' or ');
}

export interface ConditionBuilderProps {
  /** Names the conditions, such as "Create an alert when". */
  label: string;
  value: ConditionGroup;
  onChange: (value: ConditionGroup) => void;
  fields: ConditionField[];
  /** Levels of groups inside the first one. 0 allows none. */
  maxDepth?: 0 | 1 | 2;
  /** Shows an error at every condition without a value. Set it when the user tries to save. */
  showErrors?: boolean;
  disabled?: boolean;
  helperText?: ReactNode;
}

export function ConditionBuilder({ label, value, onChange, fields, maxDepth = 1, showErrors = false, disabled = false, helperText }: ConditionBuilderProps) {
  const domId = useDtId('conditions');
  const root = useRef<HTMLFieldSetElement>(null);
  // Where focus goes after a condition is added or removed: a selector inside this component.
  const focusNext = useRef<string | null>(null);
  useEffect(() => {
    if (!focusNext.current) return;
    root.current?.querySelector<HTMLElement>(focusNext.current)?.focus();
    focusNext.current = null;
  }, [value]);

  const newId = () => {
    const ids = (g: ConditionGroup): string[] => [g.id, ...g.conditions.flatMap((c) => (isGroup(c) ? ids(c) : [c.id]))];
    const used = new Set(ids(value));
    let n = used.size;
    while (used.has(`c${n}`)) n += 1;
    return `c${n}`;
  };
  const blank = (id: string): Condition => ({ id, field: fields[0].id, operator: OPERATORS[fields[0].type][0][0], value: null });
  /** Reports a copy of the tree in which one group is changed. */
  const changeGroup = (groupId: string, change: (g: ConditionGroup) => ConditionGroup) => {
    const walk = (g: ConditionGroup): ConditionGroup => (g.id === groupId ? change(g) : { ...g, conditions: g.conditions.map((c) => (isGroup(c) ? walk(c) : c)) });
    onChange(walk(value));
  };
  const changeCondition = (group: ConditionGroup, next: Condition) => changeGroup(group.id, (g) => ({ ...g, conditions: g.conditions.map((c) => (c.id === next.id ? next : c)) }));
  const add = (group: ConditionGroup) => {
    const id = newId();
    focusNext.current = `[data-condition="${id}"] select`;
    changeGroup(group.id, (g) => ({ ...g, conditions: [...g.conditions, blank(id)] }));
  };
  const addGroup = (group: ConditionGroup) => {
    const id = newId();
    focusNext.current = `[data-condition="${id}-1"] select`;
    changeGroup(group.id, (g) => ({ ...g, conditions: [...g.conditions, { id, match: g.match === 'all' ? 'any' : 'all', conditions: [blank(`${id}-1`)] }] }));
  };
  const remove = (group: ConditionGroup, id: string) => {
    focusNext.current = `[data-add="${group.id}"]`;
    changeGroup(group.id, (g) => ({ ...g, conditions: g.conditions.filter((c) => c.id !== id) }));
  };

  const valueField = (group: ConditionGroup, c: Condition, field: ConditionField) => {
    if (!needsValue(c.operator)) return <span className="dt--condition__no-value" />;
    const error = showErrors && !isComplete(c) ? (field.type === 'select' ? 'Choose a value' : 'Enter a value') : undefined;
    const set = (v: Condition['value']) => changeCondition(group, { ...c, value: v });
    const items = (field.options ?? []).map((o) => ({ id: o.value, label: o.label }));
    const common = { size: 'sm', disabled, invalidText: error } as const;
    if (field.type === 'number') return <NumberInput key={field.id} {...common} label={field.unit ? `Value (${field.unit})` : 'Value'} hideSteppers value={typeof c.value === 'number' ? c.value : null} onChange={set} />;
    if (field.type === 'select' && takesList(c.operator)) return <MultiSelect {...common} label="Value" items={items} value={Array.isArray(c.value) ? c.value : []} onChange={set} placeholder="Choose values" invalid={!!error} />;
    if (field.type === 'select') return <Dropdown {...common} label="Value" items={items} value={typeof c.value === 'string' ? c.value : null} onChange={set} placeholder="Choose a value" invalid={!!error} />;
    return <TextInput {...common} label="Value" value={typeof c.value === 'string' ? c.value : ''} onChange={(e) => set(e.target.value)} invalid={!!error} autoComplete="off" />;
  };

  const row = (group: ConditionGroup, c: Condition, i: number, path: string) => {
    const field = fields.find((f) => f.id === c.field) ?? fields[0];
    return (
      <div role="group" aria-label={`Condition ${path}`} data-condition={c.id} className={cx('dt--condition', i > 0 && !isGroup(group.conditions[i - 1]) && 'dt--condition--compact')}>
        <Select
          label="Field"
          size="sm"
          value={field.id}
          disabled={disabled}
          onChange={(e) => {
            const next = fields.find((f) => f.id === e.target.value)!;
            const keep = next.type === field.type && OPERATORS[next.type].some(([o]) => o === c.operator);
            changeCondition(group, { ...c, field: next.id, operator: keep ? c.operator : OPERATORS[next.type][0][0], value: null });
          }}
        >
          {fields.map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </Select>
        <Select
          label="Operator"
          size="sm"
          value={c.operator}
          disabled={disabled}
          onChange={(e) => {
            const operator = e.target.value as ConditionOperator;
            // One value becomes a list of one, and back, so that the user does not enter it again.
            const first = Array.isArray(c.value) ? (c.value[0] ?? null) : c.value;
            const list = Array.isArray(c.value) ? c.value : c.value === null ? null : [String(c.value)];
            changeCondition(group, { ...c, operator, value: !needsValue(operator) ? null : takesList(operator) ? list : first });
          }}
        >
          {OPERATORS[field.type].map(([o, text]) => (
            <option key={o} value={o}>
              {text}
            </option>
          ))}
        </Select>
        {valueField(group, c, field)}
        <div className="dt--field">
          <span className="dt--label" aria-hidden>
            &nbsp;
          </span>
          <button type="button" className="dt--condition__remove" aria-label={`Remove condition ${path}`} disabled={disabled} onClick={() => remove(group, c.id)}>
            <Trash2 size={16} aria-hidden />
          </button>
        </div>
      </div>
    );
  };

  const groupView = (group: ConditionGroup, depth: number, path: string, parent?: ConditionGroup): ReactNode => (
    <div className={cx('dt--conditions__group', depth > 0 && 'dt--conditions__group--inner')} role={depth ? 'group' : undefined} aria-label={depth ? `Group ${path}` : undefined}>
      <div className="dt--conditions__head">
        <Select label="Match" inline size="sm" value={group.match} disabled={disabled} onChange={(e) => changeGroup(group.id, (g) => ({ ...g, match: e.target.value as ConditionGroup['match'] }))}>
          <option value="all">all conditions</option>
          <option value="any">any condition</option>
        </Select>
        {parent && (
          <button type="button" className="dt--condition__remove" aria-label={`Remove group ${path}`} disabled={disabled} onClick={() => remove(parent, group.id)}>
            <Trash2 size={16} aria-hidden />
          </button>
        )}
      </div>
      {group.conditions.length === 0 ? (
        <p className="dt--conditions__empty">No conditions yet. Add the first one.</p>
      ) : (
        <ul className="dt--conditions__list">
          {group.conditions.map((c, i) => {
            const at = path ? `${path}.${i + 1}` : String(i + 1);
            return (
              <li key={c.id} className="dt--conditions__item">
                {i > 0 && <span className="dt--conditions__joiner">{group.match === 'all' ? 'and' : 'or'}</span>}
                {isGroup(c) ? groupView(c, depth + 1, at, group) : row(group, c, i, at)}
              </li>
            );
          })}
        </ul>
      )}
      <div className="dt--conditions__actions">
        <Button kind="ghost" size="sm" icon={Plus} disabled={disabled} data-add={group.id} onClick={() => add(group)} aria-describedby={path ? `${domId}-${group.id}` : undefined}>
          Add condition
        </Button>
        {depth < maxDepth && (
          <Button kind="ghost" size="sm" icon={Plus} disabled={disabled} onClick={() => addGroup(group)}>
            Add group
          </Button>
        )}
        {path && (
          <span id={`${domId}-${group.id}`} hidden>
            To group {path}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <fieldset ref={root} className="dt--conditions">
      <legend className="dt--conditions__label">{label}</legend>
      {helperText && <p className="dt--helper dt--conditions__helper">{helperText}</p>}
      {groupView(value, 0, '')}
      {value.conditions.length > 0 && (
        <p className="dt--conditions__summary" role="status">
          {describeConditions(value, fields)}
        </p>
      )}
    </fieldset>
  );
}
