import { useState, type CSSProperties, type ReactNode } from 'react'

/* The Lastcall post's plain figures (see .claude/skills/blog-visuals): the 150-link result grid and the real
   screenshots. The post's other figures are staged scenes (lastcall-scenes*.tsx, lastcall-mechanisms.tsx).
   Colours come from the site tokens, so light and dark both work; the accent marks what Lastcall acts on. */

const ui: CSSProperties = { fontFamily: 'var(--font-ui)' }
const frame: CSSProperties = {
  ...ui,
  borderTop: '1px solid var(--color-ink)',
  borderBottom: '1px solid var(--color-rule)',
  padding: '1.125rem 0 1.25rem',
}
const body: CSSProperties = { fontSize: '0.8125rem', color: 'var(--color-ink-2)', lineHeight: 1.45 }
const accent = 'var(--color-accent)'
const wash = 'transparent' // no tinted boxes: the accent is carried by lines and type
const plainList: CSSProperties = { listStyle: 'none', margin: 0, padding: 0 }

function Figure({ caption, label, children }: { caption: ReactNode; label: string; children: ReactNode }) {
  return (
    <figure role="group" aria-label={label}>
      <div style={frame}>{children}</div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

/* ── 150 real links, one square each ──────────────────────────────── */

type Kind = 'caught' | 'missed' | 'cant' | 'fresh'
const GROUPS: { kind: Kind; n: number; label: string }[] = [
  { kind: 'caught', n: 59, label: 'Stale, caught' },
  { kind: 'missed', n: 3, label: 'Stale, still waiting for a second look' },
  { kind: 'cant', n: 3, label: "Can't check, as expected" },
  { kind: 'fresh', n: 85, label: 'Fresh, left alone' },
]
const COLS = 25
const SIZE = 14
const GAP = 4

function Square({ kind, x, y, label, dim }: { kind: Kind; x: number; y: number; label: string; dim?: boolean }) {
  const common = { x: x + 0.75, y: y + 0.75, width: SIZE - 1.5, height: SIZE - 1.5, rx: 3 }
  const style: CSSProperties =
    kind === 'caught' ? { fill: accent }
    : kind === 'missed' ? { fill: 'none', stroke: accent, strokeWidth: 1.5 }
    : kind === 'cant' ? { fill: 'none', stroke: 'var(--color-ink-3)', strokeWidth: 1.5, strokeDasharray: '3 2' }
    : { fill: 'var(--color-ink-3)', opacity: 0.32 }
  return (
    <rect {...common} style={{ ...style, ...(dim ? { opacity: 0.12 } : null), transition: 'opacity 200ms ease' }}>
      <title>{label}</title>
    </rect>
  )
}

export function HarnessGrid() {
  const [focus, setFocus] = useState<Kind | null>(null)
  const cells = GROUPS.flatMap((g) => Array.from({ length: g.n }, () => g))
  const rows = Math.ceil(cells.length / COLS)
  const w = COLS * (SIZE + GAP) - GAP
  const h = rows * (SIZE + GAP) - GAP
  return (
    <Figure
      label="Accuracy test on 150 real links, November 9, 2026"
      caption="The run on November 9: 150 real links, one square each. No fresh link was called stale. Tap a group to pick it out."
    >
      <svg data-fluid viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', display: 'block' }} role="img" aria-label="59 stale links caught, 3 stale links still waiting for a second look, 3 can't check, 85 fresh links left alone. No fresh link was marked stale.">
        {cells.map((g, i) => (
          <Square key={i} kind={g.kind} label={g.label} dim={focus !== null && focus !== g.kind} x={(i % COLS) * (SIZE + GAP)} y={Math.floor(i / COLS) * (SIZE + GAP)} />
        ))}
      </svg>
      <ul data-plain style={{ ...plainList, margin: '0.875rem 0 0', display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
        {GROUPS.map((g) => (
          <li key={g.kind} style={{ margin: 0 }}>
            <button
              type="button"
              aria-pressed={focus === g.kind}
              onClick={() => setFocus((f) => (f === g.kind ? null : g.kind))}
              style={{
                ...ui, ...body,
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem', minHeight: 32,
                padding: '0.25rem 0.625rem', borderRadius: 4, cursor: 'pointer',
                border: `1px solid ${focus === g.kind ? accent : 'var(--color-rule)'}`,
                background: focus === g.kind ? wash : 'transparent',
              }}
            >
              <svg width={SIZE} height={SIZE} aria-hidden="true">
                <Square kind={g.kind} x={0} y={0} label={g.label} />
              </svg>
              <span>
                <strong style={{ color: 'var(--color-ink)', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{g.n}</strong> {g.label.toLowerCase()}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Figure>
  )
}

/* ── Real screenshots ─────────────────────────────────────────────────── */

export function Screenshot({ src, alt, caption, width, height, narrow }: { src: string; alt: string; caption: ReactNode; width: number; height: number; narrow?: boolean }) {
  return (
    <figure>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        style={{ width: '100%', maxWidth: narrow ? '24rem' : undefined, margin: narrow ? '0 auto' : undefined, height: 'auto', display: 'block', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-rule)' }}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
