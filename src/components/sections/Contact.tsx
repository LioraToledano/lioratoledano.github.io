import { type FormEvent, useRef, useState } from 'react'
import { ArrowUpRight, Check, Download, Phone } from 'lucide-react'
import { motion } from 'framer-motion'

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!formRef.current) return
    setSending(true)
    const data = new FormData(formRef.current)
    try {
      await fetch('https://formspree.io/f/xdoqrnnk', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      setSent(true)
    } catch {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32" style={{ background: 'var(--color-surface)' }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">

        <div className="mb-14">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-display text-5xl font-black select-none" style={{ color: 'var(--color-surface-2)' }}>06</span>
            <div>
              <p className="section-label">Contact</p>
              <div className="mt-1.5 h-[2px] w-10" style={{ background: 'var(--color-accent)' }} />
            </div>
          </div>
          <h2 className="font-display text-4xl font-bold italic leading-tight tracking-tight md:text-5xl">
            Un poste de Cheffe de Projet<br />à me proposer ?
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>
            Disponible immédiatement pour un CDI en gestion de projet IT — idéalement à Paris ou en remote. Je réponds sous 24h.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          {/* Form */}
          <div className="rounded p-8 md:p-10" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-s)' }}>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center gap-5 py-20 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ background: 'var(--color-accent)' }}>
                  <Check className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold italic">Message envoyé !</h3>
                  <p className="mt-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>Je vous réponds dans les meilleurs délais.</p>
                </div>
              </motion.div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Prénom" name="firstname" placeholder="Sophie" required />
                  <Field label="Nom" name="lastname" placeholder="Martin" required />
                </div>
                <Field label="Email" name="email" type="email" placeholder="sophie@entreprise.com" required />
                <Field label="Entreprise" name="company" placeholder="Votre entreprise" />
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Décrivez le poste ou votre besoin..."
                    className="w-full resize-none rounded px-4 py-3 text-sm outline-none transition-colors focus:border-[#c74040]"
                    style={{ border: '1px solid var(--color-border)', background: 'var(--color-surface)' }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full rounded py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-85 disabled:opacity-60"
                  style={{ background: 'var(--color-accent)' }}
                >
                  {sending ? 'Envoi…' : 'Envoyer le message →'}
                </button>
              </form>
            )}
          </div>

          {/* Info sidebar */}
          <div className="flex flex-col gap-5">
            {/* Quick links */}
            <div className="rounded p-7" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-s)' }}>
              <p className="mb-5 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>Me retrouver</p>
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
                  href="/CV_Liora_Toledano_Full-Stack.pdf"
                  download
                  icon={<Download className="h-4 w-4" />}
                  label="Télécharger mon CV"
                  sub="CV_Liora_Toledano.pdf"
                />
              </div>
            </div>

            {/* Availability card */}
            <div className="rounded p-7 text-white" style={{ background: 'var(--color-accent)' }}>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest opacity-70">Disponibilité</p>
              <p className="font-display text-3xl font-bold italic leading-tight">Disponible<br />immédiatement</p>
              <div className="mt-5 space-y-2">
                {['CDI uniquement', 'Paris / Remote', 'Cheffe de Projet IT'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-semibold opacity-90">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* PM tagline */}
            <div className="rounded p-7" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
              <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--color-accent)' }}>Mon approche</p>
              <p className="font-display text-lg font-bold italic leading-tight">
                Cadrage · Pilotage · Livraison
              </p>
              <p className="mt-3 text-xs leading-5" style={{ color: 'var(--color-text-muted)' }}>
                Background full-stack — je parle aux développeurs et aux métiers. Culture Agile, maîtrise des outils PM, sensibilité budget.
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
        className="w-full rounded px-4 py-3 text-sm outline-none transition-colors focus:border-[#c74040]"
        style={{ border: '1px solid var(--color-border)', background: 'var(--color-surface)' }}
      />
    </div>
  )
}

function ContactLink({
  href, icon, label, sub, download,
}: {
  href: string; icon: React.ReactNode; label: string; sub: string; download?: boolean
}) {
  return (
    <a
      href={href}
      download={download}
      target={download ? undefined : '_blank'}
      rel={download ? undefined : 'noopener noreferrer'}
      className="flex items-center gap-4 group"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded transition-colors group-hover:bg-[#c74040] group-hover:text-white" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold transition-colors group-hover:text-[#c74040]">{label}</p>
        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{sub}</p>
      </div>
    </a>
  )
}
