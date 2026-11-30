import type { ReactNode } from 'react'

export function SectionHeader({ number, label, title }: { number: string; label: string; title?: ReactNode }) {
  return (
    <div>
      <div className="flex items-end gap-5 mb-5">
        <span
          aria-hidden="true"
          className="font-display font-black select-none leading-none"
          style={{
            fontSize: 'clamp(4rem, 8vw, 7rem)',
            background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-plum) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            opacity: 0.35,
          }}
        >
          {number}
        </span>
        <div className="pb-2">
          <p className="section-label">{label}</p>
          <div className="mt-1.5 h-[2px] w-10" style={{ background: 'var(--color-accent)' }} />
        </div>
      </div>
      {title && <h2 className="font-display font-black leading-tight tracking-tight" style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}>{title}</h2>}
    </div>
  )
}
