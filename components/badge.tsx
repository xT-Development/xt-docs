// Badge chips and the Frameworks row shown at the top of each resource's landing page.
import type { ReactNode } from 'react'

type Tone = 'accent' | 'neutral' | 'warn'

// Square, flat chips in the brand tokens (public/brand.css); red and amber mean state only.
const TONES: Record<Tone, { fg: string; bg: string; border: string }> = {
  accent: {
    fg: 'var(--color-accent)',
    bg: 'var(--color-accent-tint)',
    border: 'var(--color-accent-tint)'
  },
  neutral: {
    fg: 'var(--color-text-muted)',
    bg: 'transparent',
    border: 'var(--color-border)'
  },
  warn: {
    fg: 'var(--color-warning)',
    bg: 'transparent',
    border: 'var(--color-warning)'
  }
}

export function Badge({
  children,
  tone = 'accent',
  mono = false
}: {
  children: ReactNode
  tone?: Tone
  mono?: boolean
}) {
  const t = TONES[tone]
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '0.25rem 0.55rem',
        fontFamily: mono ? 'var(--font-mono)' : undefined,
        fontSize: mono ? '0.75rem' : '0.8125rem',
        fontWeight: 500,
        lineHeight: 1.2,
        color: t.fg,
        background: t.bg,
        border: `1px solid ${t.border}`,
        whiteSpace: 'nowrap'
      }}
    >
      {children}
    </span>
  )
}

/** Supported-framework chips shown on a resource's landing page. */
export function Frameworks({ items }: { items: string[] }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '0.4rem',
        // Always the first block of a page body: pull it up to the header it describes.
        margin: '-1.5rem 0 2rem'
      }}
    >
      <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginRight: '0.125rem' }}>
        Frameworks:
      </span>
      {items.map(item => (
        // Framework codes (QBX, Ox) print in mono; the word "Standalone" doesn't.
        <Badge key={item} tone="neutral" mono={!/standalone/i.test(item)}>
          {item}
        </Badge>
      ))}
    </div>
  )
}
