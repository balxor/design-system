import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import palette from '../../../../tokens/color/palette.json';

// FND-002 Color tokens, FND-003 Themes, FND-008 Data visualization.
// The scales come from the token source. The semantic swatches read the CSS custom properties, so they follow the theme toolbar.

type Ramp = Record<string, { $value: string }>;
const GRADES = ['10', '20', '30', '40', '50', '60', '70', '80', '90', '100'];
const ramp = (hue: 'gray' | 'blue' | 'gold') => GRADES.map((g) => ({ grade: g, hex: (palette[hue] as Ramp)[g].$value }));

const DARK_TEXT = (palette.gray as Ramp)['100'].$value;

const v = (token: string) => `var(--dt-${token})`;
const page: CSSProperties = { display: 'grid', gap: 'var(--dt-spacing-09)', maxWidth: 1120, color: v('text-primary'), fontFamily: 'var(--dt-font-family-sans)' };
const h2: CSSProperties = { fontSize: 'var(--dt-heading-03-font-size)', fontWeight: 400, margin: '0 0 var(--dt-spacing-03)' };
const lead: CSSProperties = { fontSize: 'var(--dt-body-01-font-size)', color: v('text-secondary'), margin: '0 0 var(--dt-spacing-05)', maxWidth: 720 };
const mono: CSSProperties = { fontFamily: 'var(--dt-font-family-mono)', fontSize: 'var(--dt-code-01-font-size)' };
const label: CSSProperties = { fontSize: 'var(--dt-label-01-font-size)', color: v('text-secondary') };

function Section({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <section>
      <h2 style={h2}>{title}</h2>
      <p style={lead}>{intro}</p>
      {children}
    </section>
  );
}

function Scale({ name, hue, source }: { name: string; hue: 'gray' | 'blue' | 'gold'; source?: string }) {
  return (
    <div style={{ marginBottom: 'var(--dt-spacing-06)' }}>
      <div style={{ ...label, marginBottom: 'var(--dt-spacing-03)' }}>{name}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(96px, 1fr))' }}>
        {ramp(hue).map(({ grade, hex }) => (
          <div key={grade}>
            <div style={{ background: hex, height: 56 }} />
            <div style={{ fontSize: 'var(--dt-label-01-font-size)', marginTop: 'var(--dt-spacing-02)' }}>
              {hue}-{grade}
              {grade === source ? ' (brand)' : ''}
            </div>
            <div style={{ ...mono, color: v('text-secondary') }}>{hex}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Token({ token, text, note }: { token: string; text?: string; note: string }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: 'var(--dt-spacing-04)', alignItems: 'center' }}>
      <div style={{ width: 48, height: 48, background: v(token), color: text ? v(text) : undefined, border: `1px solid ${v('border-subtle-01')}`, display: 'grid', placeItems: 'center', fontSize: 'var(--dt-label-01-font-size)' }}>
        {text ? 'Aa' : null}
      </div>
      <div>
        <div style={mono}>{token}</div>
        <div style={label}>{note}</div>
      </div>
    </div>
  );
}

const grid: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 'var(--dt-spacing-05)' };

const SHARE = [
  { name: 'Gray', share: 80, token: 'layer-01', use: 'Backgrounds, layers, selected items, borders and text' },
  { name: 'Blue', share: 12, token: 'interactive', use: 'Interactive elements' },
  { name: 'Status', share: 5, token: 'support-error', use: 'Severity and status, always with a label or icon' },
  { name: 'Gold', share: 3, token: 'background-brand-accent', use: 'Brand accent only' },
];

const SEVERITY = [
  { level: 'Critical', token: 'support-error' },
  { level: 'High', token: 'support-caution-major' },
  { level: 'Medium', token: 'support-caution-minor' },
  { level: 'Low', token: 'support-info' },
];

const RULES = [
  'Gray covers about 80% of a screen, blue about 12%, status colors about 5% and gold about 3%.',
  'Blue marks what the user can act on: primary buttons, links and focus. It is not used for decoration. Selected rows and items are gray.',
  'Gold 50 has a contrast of 2.0:1 on white. On light surfaces it is a fill with dark text (text-on-brand-accent), never text or an icon. On dark surfaces it can be text.',
  'Gold is never a status color. Medium severity is yellow (support-caution-minor), and gold is not placed next to a severity indicator.',
  'A status color always comes with a label or an icon.',
  'Every text color reaches 4.5:1 on the surfaces it is paired with in tokens/color/pairings.json, in all four themes.',
];

function ColorPage() {
  return (
    <div style={page}>
      <Section title="Brand colors" intro="Blue 60 is the DTrust brand and interactive color. The DTrust identity, purple #663091 with gold, appears only in the brand mark and the purple avatar. Gold 50 is the accent. Products use the semantic tokens below, not these values.">
        <div style={grid}>
          <div style={{ background: (palette.blue as Ramp)['60'].$value, color: '#ffffff', padding: 'var(--dt-spacing-06)', minHeight: 140, display: 'grid', alignContent: 'space-between' }}>
            <span style={{ fontSize: 'var(--dt-heading-02-font-size)' }}>Blue 60</span>
            <span style={mono}>{(palette.blue as Ramp)['60'].$value} · brand and interactive</span>
          </div>
          <div style={{ background: palette.brand.purple.$value, color: '#ffffff', padding: 'var(--dt-spacing-06)', minHeight: 140, display: 'grid', alignContent: 'space-between' }}>
            <span style={{ fontSize: 'var(--dt-heading-02-font-size)' }}>Brand purple</span>
            <span style={mono}>{palette.brand.purple.$value} · brand mark and purple avatar only</span>
          </div>
          <div style={{ background: (palette.gold as Ramp)['50'].$value, color: DARK_TEXT, padding: 'var(--dt-spacing-06)', minHeight: 140, display: 'grid', alignContent: 'space-between' }}>
            <span style={{ fontSize: 'var(--dt-heading-02-font-size)' }}>Gold 50</span>
            <span style={mono}>{(palette.gold as Ramp)['50'].$value} · accent</span>
          </div>
        </div>
      </Section>

      <Section title="Proportion on a screen" intro="Gray carries the layout. Blue marks the interactive elements, status colors mark what needs attention and gold is a small accent.">
        <div style={{ display: 'flex', height: 48 }} role="img" aria-label="Gray 80%, blue 12%, status 5%, gold 3%">
          {SHARE.map((s) => (
            <div key={s.name} style={{ flex: s.share, background: v(s.token), borderRight: `1px solid ${v('background')}` }} />
          ))}
        </div>
        <div style={{ ...grid, marginTop: 'var(--dt-spacing-05)' }}>
          {SHARE.map((s) => (
            <div key={s.name}>
              <div style={{ fontSize: 'var(--dt-body-01-font-size)' }}>
                {s.name} · {s.share}%
              </div>
              <div style={label}>{s.use}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Scales" intro="Each scale has ten grades from 10, the lightest, to 100, the darkest.">
        <Scale name="Gray" hue="gray" />
        <Scale name="Blue" hue="blue" source="60" />
        <Scale name="Gold" hue="gold" source="50" />
      </Section>

      <Section title="Semantic tokens" intro="The values below follow the theme chosen in the toolbar.">
        <div style={grid}>
          <Token token="background" note="Page background" />
          <Token token="layer-01" note="Containers on the background" />
          <Token token="border-subtle-01" note="Dividers" />
          <Token token="text-primary" note="Body text and headings" />
          <Token token="text-secondary" note="Labels and secondary text" />
          <Token token="interactive" note="Interactive elements" />
          <Token token="button-primary" text="text-on-color" note="Primary button" />
          <Token token="button-secondary" text="text-on-color" note="Secondary button" />
          <Token token="link-primary" note="Links" />
          <Token token="focus" note="Focus indicator" />
          <Token token="layer-selected-01" note="Selected row or item" />
          <Token token="background-brand-accent" text="text-on-brand-accent" note="Brand accent, with text-on-brand-accent" />
        </div>
      </Section>

      <Section title="Status" intro="The four severity levels and the support colors are separate from the brand colors. Each level has its own icon shape (CMP-027).">
        <div style={grid}>
          {SEVERITY.map((s) => (
            <Token key={s.level} token={s.token} note={`${s.level} severity`} />
          ))}
          <Token token="support-success" note="Success" />
          <Token token="support-info" note="Information" />
        </div>
      </Section>

      <Section title="Categorical chart colors" intro="Series take the colors in this order, which puts different colors next to each other (FND-008).">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(72px, 1fr))', gap: 'var(--dt-spacing-03)' }}>
          {Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(2, '0')).map((n) => (
            <div key={n}>
              <div style={{ height: 40, background: v(`data-viz-categorical-${n}`) }} />
              <div style={{ ...mono, marginTop: 'var(--dt-spacing-02)' }}>{n}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Rules" intro="These rules apply to every DTrust product (FND-002).">
        <ul style={{ margin: 0, paddingLeft: 'var(--dt-spacing-06)', display: 'grid', gap: 'var(--dt-spacing-03)', fontSize: 'var(--dt-body-01-font-size)', maxWidth: 720 }}>
          {RULES.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

const meta = { title: 'Foundations/Color', parameters: { layout: 'padded' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = { render: () => <ColorPage /> };
