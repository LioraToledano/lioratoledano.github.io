import { CV_URL, CV_FILENAME } from '../../data/cv'

export function Footer() {
  return (
    <footer className="border-t py-10" style={{ borderColor: 'var(--color-border)' }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="font-display text-lg font-bold">
            L<span style={{ color: 'var(--color-accent-text)' }}>.</span>T
          </span>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            © 2026 Liora Toledano · Cheffe de Projet IT · Paris
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://www.linkedin.com/in/liora-toledano/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium transition-colors"
              style={{ color: 'var(--color-text-muted)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-accent-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
            >
              LinkedIn ↗
            </a>
            <a
              href={CV_URL}
              download={CV_FILENAME}
              className="text-xs font-medium transition-colors"
              style={{ color: 'var(--color-text-muted)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-accent-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
            >
              CV ↓
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
