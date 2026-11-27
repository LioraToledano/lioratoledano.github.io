import { motion } from 'framer-motion'
import { ArrowDown, CheckCircle } from 'lucide-react'

const pmPhases = [
  {
    phase: '01 / Cadrage',
    items: ['Cahier des charges', 'Budget prévisionnel', 'Registre des risques', 'Spécifications fonctionnelles'],
    status: 'Terminé',
  },
  {
    phase: '02 / Pilotage',
    items: ['18 sprints coordonnés', '8 développeurs managés', '0 dépassement de jalon', 'Tableau de bord Confluence'],
    status: 'Continu',
  },
  {
    phase: '03 / Livraison',
    items: ['Pitch validé par des pros', 'Budget: dans enveloppe', 'Recette fonctionnelle ✓', 'Documentation livrée'],
    status: 'Validé',
  },
]

const tags = ['Agile · Scrum', 'Jira · Confluence', 'Budget & risques', 'Recette · MEP']

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      {/* Thin accent top bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'var(--color-accent)' }} />

      {/* Soft grid */}
      <div className="absolute inset-0 soft-grid" aria-hidden="true" />

      {/* Subtle glow — très discret, non coloré */}
      <div className="absolute top-1/3 right-1/4 h-80 w-80 rounded-full blur-3xl opacity-[0.04]" style={{ background: '#ffffff' }} aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid min-h-screen grid-cols-1 gap-0 lg:grid-cols-[1fr_480px]">

          {/* LEFT */}
          <div className="flex flex-col justify-center pt-28 pb-16 pr-0 lg:pr-14">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="section-label mb-7">Portfolio · Cheffe de Projet IT</p>

              {/* Name */}
              <div className="font-display leading-[0.86] tracking-[-0.03em]">
                <div className="text-[clamp(4.5rem,11vw,10.5rem)] font-normal italic" style={{ color: 'rgba(240,235,231,0.45)' }}>
                  Liora
                </div>
                <div className="text-[clamp(4.5rem,12vw,11.5rem)] font-black text-white">
                  Toledano
                </div>
              </div>

              {/* Accent line */}
              <div className="mt-5 mb-7 h-[3px] w-20" style={{ background: 'var(--color-accent)' }} />

              {/* Title */}
              <div className="inline-flex items-center gap-2 rounded px-5 py-2.5 text-sm font-bold tracking-wide text-white mb-7" style={{ background: 'var(--color-accent)' }}>
                Cheffe de Projet IT · Profil technique
              </div>

              {/* Tagline */}
              <p className="max-w-xl text-base leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                J&apos;organise, je pilote, je livre — avec une culture technique qui fait la différence.
                Cadrage · Planification · Suivi d&apos;équipe · Recette · <span className="font-semibold text-white">Paris · Disponible immédiatement.</span>
              </p>

              {/* Tags */}
              <div className="mt-7 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="rounded px-3.5 py-2 text-xs font-semibold" style={{ border: '1px solid var(--color-border-s)', color: 'var(--color-text-muted)' }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#cases"
                  className="flex items-center gap-2 rounded px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-85"
                  style={{ background: 'var(--color-accent)' }}
                >
                  Voir mes cas pratiques
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="flex items-center gap-2 rounded px-6 py-3.5 text-sm font-bold uppercase tracking-wider transition-colors hover:border-[#c74040] hover:text-white"
                  style={{ border: '1px solid var(--color-border-s)', color: 'var(--color-text-muted)' }}
                >
                  Me contacter ↗
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — PM Dashboard */}
          <div className="hidden lg:flex flex-col justify-center gap-5 pt-28 pb-16">
            {/* Project status board */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-lg"
              style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-s)' }}
            >
              {/* Card header */}
              <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid var(--color-border)', background: 'var(--color-surface-2)' }}>
                <div>
                  <p className="section-label">DynamicSpace · Tableau de bord PM</p>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--color-text-faint)' }}>Projet de fin d&apos;études Epitech · 18 mois</p>
                </div>
                <span className="rounded px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white" style={{ background: 'var(--color-accent)' }}>Livré ✓</span>
              </div>

              {/* Phases */}
              <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                {pmPhases.map((phase, i) => (
                  <motion.div
                    key={phase.phase}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="p-5"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-black uppercase tracking-widest" style={{ color: 'var(--color-accent)' }}>{phase.phase}</p>
                      <span className="rounded px-2 py-0.5 text-[10px] font-bold" style={{ background: 'rgba(199,64,64,0.12)', color: 'var(--color-accent)', border: '1px solid rgba(199,64,64,0.2)' }}>
                        {phase.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {phase.items.map((item) => (
                        <div key={item} className="flex items-center gap-1.5">
                          <CheckCircle className="h-3 w-3 shrink-0" style={{ color: 'var(--color-accent)' }} />
                          <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-3 gap-3"
            >
              {[
                { n: '3', label: 'projets pilotés' },
                { n: '8', label: 'développeurs managés' },
                { n: '18', label: 'mois DynamicSpace' },
              ].map((s) => (
                <div key={s.label} className="rounded-lg p-4 text-center" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                  <p className="font-display text-3xl font-black" style={{ color: 'var(--color-accent)' }}>{s.n}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide leading-4" style={{ color: 'var(--color-text-faint)' }}>{s.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="rounded-lg p-5"
              style={{ background: 'var(--color-accent-light)', border: '1px solid rgba(199,64,64,0.2)' }}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-black uppercase tracking-widest" style={{ color: 'var(--color-accent)' }}>Disponibilité</p>
                <span className="h-2 w-2 rounded-full animate-pulse" style={{ background: 'var(--color-accent)' }} />
              </div>
              <p className="mt-2 text-sm font-bold text-white">CDI · Paris ou Remote · Immédiatement</p>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        <ArrowDown className="h-5 w-5" style={{ color: 'var(--color-text-faint)' }} />
      </motion.div>
    </section>
  )
}
