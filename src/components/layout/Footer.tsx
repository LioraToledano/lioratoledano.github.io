export function Footer() {
  return (
    <footer className="border-t py-10" style={{ borderColor: 'var(--color-border)' }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="font-display text-lg font-bold">
            L<span style={{ color: 'var(--color-accent)' }}>.</span>T
          </span>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            © 2026 Liora Toledano · Cheffe de Projet IT · Paris
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://www.linkedin.com/in/liora-toledano/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium transition-colors hover:text-[#c74040]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              LinkedIn ↗
            </a>
            <a
              href="/CV_Liora_Toledano_Full-Stack.pdf"
              download
              className="text-xs font-medium transition-colors hover:text-[#c74040]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              CV ↓
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
