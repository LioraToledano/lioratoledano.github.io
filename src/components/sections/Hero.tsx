import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, CheckCircle, MapPin, Briefcase } from 'lucide-react'
import { useRef } from 'react'

const pmPhases = ['Cadrage', 'Pilotage', 'Livraison']

const tags = ['Agile · Scrum', 'Jira · Confluence', 'Budget & risques', 'Recette · MEP']

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const blobY = useTransform(scrollYProgress, [0, 1], [0, 80])

  return (
    <section ref={ref} className="relative min-h-screen pt-24" style={{ background: 'var(--color-bg)' }}>
      {/* Accent top bar — dégradé rose→orange */}
      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, var(--color-accent) 0%, var(--color-orange) 100%)' }} />

      {/* Blobs organiques — style l'autre portfolio */}
      <motion.div
        style={{ y: blobY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -right-20 top-16 h-80 w-80 sm:h-[460px] sm:w-[460px]"
          style={{
            borderRadius: '42% 58% 55% 45%',
            background: 'rgba(184,117,128,0.22)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute -left-24 bottom-10 h-72 w-72 sm:h-[400px] sm:w-[400px]"
          style={{
            borderRadius: '58% 42% 38% 62%',
            background: 'rgba(166,133,180,0.18)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute left-[42%] top-[28%] h-36 w-36 rounded-full"
          style={{
            background: 'rgba(245,199,179,0.22)',
            filter: 'blur(40px)',
          }}
        />
        {/* Blob orange — touche de chaleur */}
        <div
          className="absolute right-[30%] bottom-[20%] h-48 w-48 rounded-full"
          style={{
            background: 'rgba(200,98,42,0.12)',
            filter: 'blur(55px)',
          }}
        />
      </motion.div>

      {/* Soft grid */}
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(0,0,0,.04) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid min-h-[calc(100vh-6rem)] grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_400px]">

          {/* LEFT — text */}
          <motion.div
            className="flex flex-col justify-center pt-10 pb-4 lg:pt-0 lg:pb-0"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Section label — pill style */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-7 inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-widest"
              style={{
                background: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <span className="h-2 w-2 rounded-full animate-pulse" style={{ background: '#4ade80' }} />
              Portfolio · Cheffe de Projet IT
            </motion.div>

            {/* Name */}
            <div className="font-display leading-[0.88] tracking-[-0.025em]">
              <div className="text-[clamp(4.5rem,9vw,9.5rem)] font-black" style={{ color: 'var(--color-text)' }}>
                Liora
              </div>
              <div
                className="text-[clamp(4.5rem,9vw,9.5rem)] font-black"
                style={{
                  background: 'linear-gradient(135deg, var(--color-accent) 0%, #9B6BA0 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Toledano
              </div>
            </div>

            {/* Tagline */}
            <p className="mt-7 max-w-lg text-lg font-semibold leading-8" style={{ color: 'var(--color-text)' }}>
              Je cadre, je pilote, j&apos;accompagne la livraison.
            </p>

            <p className="mt-3 max-w-md text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>
              Paris et région parisienne
            </p>

            {/* Tags — pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full px-4 py-2 text-xs font-semibold"
                  style={{
                    border: '1px solid var(--color-border-s)',
                    color: 'var(--color-text-muted)',
                    background: 'var(--color-surface)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#experience"
                className="rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1"
                style={{ background: 'var(--color-accent-badge)' }}
              >
                Voir mes projets →
              </a>
              <a
                href="#contact"
                className="rounded-full border px-7 py-3.5 text-sm font-bold transition hover:-translate-y-1"
                style={{ borderColor: 'var(--color-border-s)', color: 'var(--color-accent-badge)', background: 'rgba(255,255,255,0.75)' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-accent-text)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border-s)'; e.currentTarget.style.color = 'var(--color-accent-badge)' }}
              >
                Me contacter ↗
              </a>
            </div>
          </motion.div>

          {/* RIGHT — carte principale, légèrement inclinée */}
          <motion.div
            className="relative mx-auto mb-16 w-full max-w-[350px] lg:mb-0 lg:max-w-none"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative overflow-hidden rounded-[1.75rem] p-2"
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                boxShadow: '0 16px 48px rgba(184,117,128,0.10)',
              }}
            >
              <div
                className="relative overflow-hidden rounded-[1.4rem]"
                style={{ background: 'var(--color-surface-2)' }}
              >
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: '1 / 1' }}>
                  <img
                    src="/photo-pro.jpg"
                    alt="Liora Toledano — Cheffe de Projet IT"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 px-5 py-3"
                    style={{ background: 'linear-gradient(to top, rgba(28,22,24,0.7) 0%, transparent 100%)' }}
                  >
                    <p className="font-display text-sm font-bold text-white">Liora Toledano</p>
                    <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.7)' }}>Cheffe de Projet IT · Paris</p>
                  </div>
                </div>

                <div className="relative p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="h-3 w-3" style={{ color: 'var(--color-accent-text)' }} />
                      <p className="text-[9px] font-black uppercase tracking-widest" style={{ color: 'var(--color-text-muted)' }}>DynamicSpace · 18 mois</p>
                    </div>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider"
                      style={{ background: 'var(--color-fill-accent)', color: 'var(--color-on-fill)' }}
                    >
                      Livré ✓
                    </span>
                  </div>

                  <div className="flex gap-1.5">
                    {pmPhases.map((phase) => (
                      <span
                        key={phase}
                        className="flex flex-1 items-center justify-center gap-1 rounded-full py-1 text-[10px] font-semibold"
                        style={{ background: 'var(--color-surface)', color: 'var(--color-text-muted)' }}
                      >
                        <CheckCircle className="h-2.5 w-2.5" style={{ color: 'var(--color-accent-text)' }} />
                        {phase}
                      </span>
                    ))}
                  </div>

                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {[
                      { n: '8', label: 'Dévs managés' },
                      { n: '18', label: 'Mois de PM' },
                      { n: '6', label: 'Jalons' },
                    ].map((s) => (
                      <div key={s.label} className="rounded-xl p-2 text-center" style={{ background: 'var(--color-surface)' }}>
                        <p className="font-display text-lg font-black leading-none" style={{ color: 'var(--color-accent-text)' }}>{s.n}</p>
                        <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wide" style={{ color: 'var(--color-text-muted)' }}>{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Pill flottante 1 — Disponible */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-2 -top-3 rounded-full px-3 py-1.5 shadow-md sm:-right-4"
              style={{ background: 'var(--color-fill-accent)', color: 'var(--color-on-fill)' }}
            >
              <span className="flex items-center gap-1.5 text-[9px] font-black tracking-widest">
                <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: 'currentColor' }} />
                DISPONIBLE CDI
              </span>
            </motion.div>

            {/* Pill flottante 2 — Paris */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -bottom-3 -left-2 rounded-full px-3 py-1.5 shadow-md sm:-left-4"
              style={{ background: 'var(--color-fill-orange)', color: 'var(--color-on-fill)' }}
            >
              <span className="flex items-center gap-1.5 text-[9px] font-black tracking-widest">
                <MapPin className="h-3 w-3" />
                PARIS · ÎLE-DE-FRANCE
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        <ArrowDown className="h-4 w-4" style={{ color: 'var(--color-text-faint)' }} />
      </motion.div>
    </section>
  )
}
