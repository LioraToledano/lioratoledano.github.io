import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#about', label: 'Parcours' },
  { href: '#cases', label: 'Cas pratiques' },
  { href: '#budget', label: 'Budget' },
  { href: '#lexique', label: 'Lexique PM' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(13,12,12,0.95)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
      }}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
        <a href="#" className="font-display text-lg font-bold tracking-tight hover:opacity-70 transition-opacity">
          L<span style={{ color: 'var(--color-accent)' }}>.</span>T
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-[#c74040]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/CV_Liora_Toledano_Full-Stack.pdf"
            download
            className="rounded px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors hover:border-[#c74040] hover:text-[#c74040]"
            style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}
          >
            CV ↓
          </a>
          <a
            href="#contact"
            className="rounded px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-85"
            style={{ background: 'var(--color-accent)' }}
          >
            Parlons-en ↗
          </a>
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t md:hidden" style={{ background: 'rgba(13,12,12,0.98)', borderColor: 'var(--color-border)' }}>
          <div className="flex flex-col px-6 py-4 gap-4">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="self-start mt-2 rounded px-4 py-2 text-xs font-bold uppercase tracking-wider text-white"
              style={{ background: 'var(--color-accent)' }}
              onClick={() => setOpen(false)}
            >
              Parlons-en ↗
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
