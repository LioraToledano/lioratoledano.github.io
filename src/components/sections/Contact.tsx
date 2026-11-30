import { type FormEvent, useRef, useState } from 'react'
import { ArrowUpRight, Check, Download, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionHeader } from '../ui/SectionHeader'
import { CV_URL, CV_FILENAME } from '../../data/cv'

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!formRef.current) return
    setSending(true)
    setFailed(false)
    const data = new FormData(formRef.current)
    try {
      const res = await fetch('https://formspree.io/f/mqpqvwek', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(`Formspree ${res.status}`)
      setSent(true)
    } catch {
      setFailed(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32" style={{ background: 'var(--color-surface-2)', borderTop: '1px solid var(--color-border)' }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">

        <div className="mb-14">
          <SectionHeader
            number="06"
            label="Contact"
            title={
              <span className="italic">
                Un poste de cheffe de projet<br />
                <span style={{ color: 'var(--color-accent-text)' }}>à me proposer ?</span>
              </span>
            }
          />
          <p className="mt-5 max-w-xl text-[15px] leading-7" style={{ color: 'var(--color-text-muted)' }}>
            Disponible immédiatement pour un CDI en gestion de projet IT à Paris et en région parisienne. Je réponds sous 24 h.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          {/* Form */}
          <div className="rounded-2xl p-6 sm:p-8 md:p-10" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', boxShadow: '0 12px 40px rgba(184,117,128,0.08)' }}>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center gap-5 py-20 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ background: 'var(--color-fill-accent)' }}>
                  <Check className="h-7 w-7" style={{ color: 'var(--color-on-fill)' }} />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold italic">Message envoyé !</h3>
                  <p className="mt-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>Je vous réponds dans les meilleurs délais.</p>
                </div>
              </motion.div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <input type="hidden" name="_subject" value="Nouveau message depuis ton portfolio" />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Prénom" name="firstname" placeholder="Sophie" required />
                  <Field label="Nom" name="lastname" placeholder="Martin" required />
                </div>
                <Field label="E-mail" name="email" type="email" placeholder="sophie@entreprise.com" required />
                <Field label="Entreprise" name="company" placeholder="Votre entreprise" />
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Décrivez le poste ou votre besoin..."
                    className="w-full resize-none rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                    onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-accent)')}
                    onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--color-border-s)')}
                    style={{ border: '1px solid var(--color-border-s)', background: 'var(--color-bg)', color: 'var(--color-text)' }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full rounded-full py-3.5 text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-85 disabled:opacity-60"
                  style={{ background: 'var(--color-fill-accent)', color: 'var(--color-on-fill)' }}
                >
                  {sending ? 'Envoi…' : 'Envoyer le message →'}
                </button>
                {failed && (
                  <p role="alert" className="rounded-xl p-4 text-sm leading-6" style={{ background: 'var(--color-accent-light)', color: 'var(--color-text)' }}>
                    Le message n&apos;a pas pu être envoyé. Vous pouvez me contacter sur{' '}
                    <a href="https://www.linkedin.com/in/liora-toledano/" target="_blank" rel="noopener noreferrer" className="font-bold underline" style={{ color: 'var(--color-accent-text)' }}>LinkedIn</a>
                    {' '}ou au{' '}
                    <a href="tel:+33667563270" className="font-bold underline" style={{ color: 'var(--color-accent-text)' }}>06 67 56 32 70</a>.
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Info sidebar */}
          <div className="flex flex-col gap-5">
            {/* Quick links */}
            <div className="rounded-2xl p-7" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
              <p className="mb-5 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-accent-text)' }}>Me retrouver</p>
              <div className="space-y-4">
                <ContactLink
                  href="https://www.linkedin.com/in/liora-toledano/"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                  label="LinkedIn"
                  sub="linkedin.com/in/liora-toledano"
                />
                <ContactLink
                  href="tel:+33667563270"
                  icon={<Phone className="h-4 w-4" />}
                  label="06 67 56 32 70"
                  sub="Appel ou SMS"
                />
                <ContactLink
                  href={CV_URL}
                  download={CV_FILENAME}
                  icon={<Download className="h-4 w-4" />}
                  label="Télécharger mon CV"
                  sub="CV · Cheffe de projet · PDF"
                />
              </div>
            </div>

            {/* Availability card */}
            <div className="rounded-2xl p-7" style={{ background: 'linear-gradient(135deg, var(--color-fill-accent) 0%, var(--color-fill-orange) 100%)', color: 'var(--color-on-fill)' }}>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest">Disponibilité</p>
              <p className="font-display text-3xl font-bold italic leading-tight">Disponible<br />immédiatement</p>
              <div className="mt-5 space-y-2">
                {['CDI uniquement', 'Paris & région parisienne', 'Cheffe de Projet IT'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'currentColor' }} />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* PM tagline */}
            <div className="rounded-2xl p-7" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
              <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--color-accent-text)' }}>Mon approche</p>
              <p className="font-display text-lg font-bold italic leading-tight">
                Cadrage · Pilotage · Livraison
              </p>
              <p className="mt-3 text-xs leading-5" style={{ color: 'var(--color-text-muted)' }}>
                Je cadre, je pilote, j&apos;accompagne la livraison. Culture Agile, maîtrise des outils PM, coordination d&apos;équipe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label, name, placeholder, type = 'text', required,
}: {
  label: string; name: string; placeholder: string; type?: string; required?: boolean
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-colors"
        onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-accent)')}
        onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--color-border-s)')}
        style={{ border: '1px solid var(--color-border-s)', background: 'var(--color-bg)', color: 'var(--color-text)' }}
      />
    </div>
  )
}

function ContactLink({
  href, icon, label, sub, download,
}: {
  href: string; icon: React.ReactNode; label: string; sub: string; download?: string
}) {
  return (
    <a
      href={href}
      download={download}
      target={download ? undefined : '_blank'}
      rel={download ? undefined : 'noopener noreferrer'}
      className="flex items-center gap-4 group"
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors"
        style={{ background: 'var(--color-accent-light)', border: '1px solid transparent', color: 'var(--color-accent-text)' }}
        onMouseEnter={(e) => { const el = e.currentTarget; el.style.background = 'var(--color-fill-accent)'; el.style.color = 'var(--color-on-fill)' }}
        onMouseLeave={(e) => { const el = e.currentTarget; el.style.background = 'var(--color-accent-light)'; el.style.color = 'var(--color-accent-text)' }}
      >
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>{label}</p>
        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{sub}</p>
      </div>
    </a>
  )
}
