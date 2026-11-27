export function Footer() {
  return (
    <footer className="border-t py-8 text-center text-xs text-[#a09098]" style={{ borderColor: 'var(--color-border)' }}>
      <p>© 2026 Liora Toledano · Cheffe de Projet IT · Paris</p>
      <p className="mt-1">
        <a href="https://www.linkedin.com/in/liora-toledano-104392226/" target="_blank" rel="noopener noreferrer" className="transition hover:text-[#443744]">LinkedIn ↗</a>
        {' · '}
        <a href="https://github.com/LioraToledano" target="_blank" rel="noopener noreferrer" className="transition hover:text-[#443744]">GitHub ↗</a>
      </p>
    </footer>
  )
}
