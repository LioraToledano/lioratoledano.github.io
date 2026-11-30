import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import type { Theme } from '../../App'
import { CV_URL, CV_FILENAME } from '../../data/cv'

const links = [
  { href: '#about', label: 'Parcours' },
  { href: '#experience', label: 'Expériences' },
  { href: '#lexique', label: 'Lexique' },
  { href: '#contact', label: 'Contact' },
]

interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const bgScrolled = theme === 'dark' ? 'rgba(18,14,21,0.96)' : 'rgba(250,250,249,0.96)'
  const mobileBg  = theme === 'dark' ? '#120E15' : '#FAFAF9'

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? bgScrolled : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: `1px solid ${scrolled ? 'var(--color-border)' : 'transparent'}`,
      }}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
        {/* Logo */}
        <a
          href="#"
          className="font-display text-xl font-black tracking-tight transition-opacity hover:opacity-70"
          style={{ color: 'var(--color-text)' }}
        >
          L<span style={{ color: 'var(--color-accent-text)' }}>.</span>T
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium transition-colors"
              style={{ color: 'var(--color-text-muted)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          {/* Theme toggle */}
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
            className="flex h-8 w-8 items-center justify-center rounded-full transition-colors"
            style={{ color: 'var(--color-text-faint)', border: '1px solid var(--color-border)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-border-s)'; e.currentTarget.style.color = 'var(--color-text-muted)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-faint)' }}
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <a
            href={CV_URL}
            download={CV_FILENAME}
            className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors"
            style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-text)'; e.currentTarget.style.color = 'var(--color-text)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-muted)' }}
          >
            CV ↓
          </a>

          <a
            href="#contact"
            className="rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-85"
            style={{ background: 'var(--color-fill-accent)', color: 'var(--color-on-fill)' }}
          >
            Parlons-en ↗
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
            className="flex h-8 w-8 items-center justify-center rounded-sm"
            style={{ color: 'var(--color-text-faint)', border: '1px solid var(--color-border)' }}
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
          <button
            className="p-2"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            style={{ color: 'var(--color-text)' }}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="border-t md:hidden"
          style={{ background: mobileBg, borderColor: 'var(--color-border)' }}
        >
          <div className="flex flex-col px-6 py-5 gap-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium"
                style={{ color: 'var(--color-text-muted)' }}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="self-start mt-1 rounded-sm px-4 py-2 text-xs font-bold uppercase tracking-wider"
              style={{ background: 'var(--color-text)', color: 'var(--color-bg)' }}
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
