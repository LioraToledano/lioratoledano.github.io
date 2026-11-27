import { motion } from 'framer-motion'
import { GraduationCap, CheckCircle } from 'lucide-react'

const experiences = [
  {
    year: '2024 — 2026',
    company: 'CashNow',
    location: 'Boulogne-Billancourt',
    type: 'SaaS · Fintech · Start-up',
    role: "Alternance — Développeuse Full-Stack & Coordination Projet",
    description: "Dans un environnement Agile à fort rythme, j'ai tenu un double rôle : développeuse full-stack ET coordinatrice projet, avec une responsabilité croissante sur le backlog, les cérémonies et la recette.",
    actions: [
      "Backlog Jira : structuration en épics, stories, sous-tâches avec estimation",
      "Cérémonies Agile : daily, sprint planning, rétro, démo bi-mensuelle",
      "Recette : fiches de test rédigées et validées avant chaque MEP",
      "Priorisation des tickets selon les besoins clients et les contraintes techniques",
      "Documentation Confluence : specs, comptes-rendus, guides utilisateur",
      "Budget API : intégration du coût des appels externes dans la planification",
    ],
    stack: ['Jira', 'Confluence', 'Agile', 'PHP', 'Symfony', 'React', 'Docker'],
    featured: false,
  },
  {
    year: '2022 — 2023',
    company: 'Azgar Promotion',
    location: 'Espagne',
    type: "Immobilier · Hôtellerie",
    role: "Alternance — Développeuse Full-Stack & Référente Projet",
    description: "En binôme de développement dans un contexte multiculturel, j'ai structuré la gestion du projet de bout en bout : spécifications, planning, reporting hebdomadaire, budget hébergement, démos client.",
    actions: [
      "Rédaction des spécifications fonctionnelles et techniques",
      "Animation de 2 dailys par semaine — 10 mois de suivi continu",
      "Trello : découpage en tâches, priorisation, suivi hebdomadaire",
      "Reporting d'avancement et démo des livrables avant mise en ligne",
      "Choix de l'hébergement selon les contraintes budgétaires client",
      "Développement et intégration Stripe dans l'enveloppe budgétaire définie",
    ],
    stack: ['Trello', 'Laravel', 'React', 'TypeScript', 'MySQL', 'Stripe'],
    featured: false,
  },
  {
    year: '2025 — 2026',
    company: 'DynamicSpace',
    location: "Projet de fin d'études · Epitech",
    type: "B2B SaaS · Réalité Augmentée",
    role: "Cheffe de Projet — Équipe de 8 développeurs · 18 mois",
    description: "Chef d'orchestre sur 18 mois d'un projet B2B SaaS innovant. Management d'une équipe de 8 développeurs, structuration A-Z (WBS, PBS, risques, budget, jalons académiques), pitch validé par des professionnels de l'industrie.",
    actions: [
      "Management d'une équipe de 8 développeurs : dailys, réunions de suivi, arbitrages",
      "WBS + PBS : découpage exhaustif du périmètre sur 18 mois",
      "Jira : rédaction des tickets, étiquettes, estimation et attribution des tâches",
      "Registre de risques avec probabilité, impact et plan de mitigation",
      "Tableau de bord Confluence mis à jour en temps réel",
      "Gestion du budget hébergement et cadrage financier complet du projet",
      "Étude de marché + pitch validé et voté par des professionnels",
      "Cahier des charges, spécifications, normes de dev, stratégie de tests",
    ],
    stack: ['Jira', 'Confluence', 'Scrum Master', 'React', 'TypeScript', 'Python', 'Django', 'Three.js', 'PostgreSQL'],
    featured: true,
  },
]

const pmSkills = [
  { label: 'Cadrage & spécifications', tools: "Cahier des charges · User Stories · Specs fonctionnelles" },
  { label: 'Backlog & priorisation', tools: "MoSCoW · Jira · Estimation · Épics & Stories" },
  { label: 'Pilotage Agile', tools: "Scrum · Daily · Sprint Planning · Rétrospective" },
  { label: 'Suivi & reporting', tools: "Tableau de bord · Jalons · KPIs · Confluence" },
  { label: 'Gestion des risques', tools: "Registre des risques · Probabilité · Impact · Mitigation" },
  { label: 'Budget & hébergement', tools: "Comparatif · Plan financier · Contingence · ROI" },
  { label: 'Recette & livraison', tools: "Fiches de test · MEP · Tests fonctionnels · Validation" },
  { label: "Coordination d'équipe", tools: "Management · Communication · Arbitrage · Animation" },
]

const techStack = ['React', 'TypeScript', 'PHP · Symfony', 'Python · Django', 'Java · Spring', 'SQL', 'Git', 'Docker']

const formations = [
  {
    year: '2023 – 2026',
    degree: 'Pre-MSc & MSc Pro — Expert IA / Data (Bac+5)',
    school: 'Epitech · Le Kremlin-Bicêtre',
    detail: "Trois ans à Epitech, centrés sur le développement informatique et la conception logicielle. Approche pratique par projets évalués par des professionnels. DynamicSpace comme projet de fin d'études de 18 mois.",
  },
  {
    year: '2021 – 2023',
    degree: 'BTS SIO — option SLAM (Bac+2)',
    school: 'ORT Daniel Mayer · Montreuil',
    detail: "Les bases du développement logiciel : PHP, Java, algorithmes, SQL, conception d'applications. Alternance chez Azgar Promotion — première gestion de projet autonome en contexte international.",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 md:py-32" style={{ background: 'var(--color-bg)' }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">

        {/* INTRO */}
        <SectionHeader number="01" label="Profil" title="Penser. Coordonner. Livrer." />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded p-8"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
          >
            <p className="text-xl font-semibold leading-8">
              Cheffe de Projet IT avec un{' '}
              <span className="font-black">background full-stack</span>{' '}
              — un profil rare à l&apos;intersection du technique et de l&apos;organisationnel.
            </p>
            <p className="mt-5 text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>
              Après un Master à Epitech Paris, quatre ans d&apos;alternance en environnement Agile m&apos;ont permis de développer une double compétence : je code, et je pilote. Je comprends les contraintes des développeurs — et je les traduis en valeur pour le métier.
            </p>
            <p className="mt-4 text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>
              J&apos;ai géré des backlogs, animé des cérémonies Agile, rédigé des spécifications, structuré des plans de risques et piloté un projet de 18 mois avec une équipe de 8 développeurs.
            </p>
          </motion.div>

          {/* PM Sprint dashboard — no code */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="overflow-hidden rounded"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-s)' }}
          >
            {/* Card header */}
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid var(--color-border)', background: 'var(--color-surface-2)' }}>
              <div>
                <p className="section-label">Sprint #12 · CashNow</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-faint)' }}>Objectif : migration API de paiement</p>
              </div>
              <span className="rounded px-2.5 py-1 text-[10px] font-black uppercase tracking-wider" style={{ background: 'rgba(199,64,64,0.15)', color: 'var(--color-accent)', border: '1px solid rgba(199,64,64,0.25)' }}>En cours</span>
            </div>

            {/* Kanban mini */}
            <div className="grid grid-cols-3 gap-0 divide-x" style={{ borderBottom: '1px solid var(--color-border)', borderColor: 'var(--color-border)' }}>
              {[
                { label: 'À faire', count: 3, color: 'var(--color-text-faint)' },
                { label: 'En cours', count: 2, color: 'var(--color-accent)' },
                { label: 'Terminé', count: 8, color: '#48a85a' },
              ].map((col) => (
                <div key={col.label} className="p-4 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: col.color }}>{col.label}</p>
                  <p className="font-display text-3xl font-black" style={{ color: col.color }}>{col.count}</p>
                  <p className="text-[10px] mt-0.5" style={{ color: 'var(--color-text-faint)' }}>stories</p>
                </div>
              ))}
            </div>

            {/* Burndown progress */}
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Avancement sprint</p>
                <p className="text-[11px] font-black" style={{ color: 'var(--color-accent)' }}>62%</p>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: 'var(--color-surface-3)' }}>
                <div className="h-full rounded-full" style={{ width: '62%', background: 'var(--color-accent)' }} />
              </div>
              <p className="mt-2 text-[10px]" style={{ color: 'var(--color-text-faint)' }}>3 jours restants · 42 story points livrés</p>
            </div>

            {/* Quick metrics */}
            <div className="grid grid-cols-3 gap-0 divide-x pt-0 p-0" style={{ borderTop: '1px solid var(--color-border)', borderColor: 'var(--color-border)' }}>
              {[
                { n: '42 pts', label: 'Vélocité' },
                { n: '1', label: 'Blocage' },
                { n: '0', label: 'Bug prod' },
              ].map((m) => (
                <div key={m.label} className="p-4 text-center">
                  <p className="text-sm font-black text-white">{m.n}</p>
                  <p className="text-[10px] mt-0.5" style={{ color: 'var(--color-text-faint)' }}>{m.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ACCROCHE */}
        <div className="mt-20 rounded px-10 py-12 md:py-16 md:px-20" style={{ background: 'var(--color-accent)' }}>
          <p className="text-xs font-bold uppercase tracking-[.2em] mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>Un profil hybride</p>
          <h3 className="font-display text-4xl font-bold italic text-white leading-tight md:text-5xl">
            &ldquo;La technique me crédibilise. La gestion me différencie.&rdquo;
          </h3>
        </div>

        {/* EXPÉRIENCES */}
        <div className="mt-24">
          <SectionHeader number="02" label="Expérience" title="Chaque mission, un projet à piloter." />

          <div className="mt-12 space-y-5">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: index * 0.06 }}
                className="overflow-hidden rounded"
                style={{ border: '1px solid var(--color-border)' }}
              >
                <div
                  className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
                  style={{
                    background: exp.featured ? 'var(--color-accent)' : 'var(--color-surface)',
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    {exp.featured && (
                      <span className="text-xs font-black uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.75)' }}>★ Projet phare</span>
                    )}
                    <span className="font-display text-2xl font-black" style={{ color: exp.featured ? '#fff' : 'var(--color-text)' }}>
                      {exp.company}
                    </span>
                    <span className="text-xs font-semibold" style={{ color: exp.featured ? 'rgba(255,255,255,0.65)' : 'var(--color-text-muted)' }}>
                      {exp.location} · {exp.type}
                    </span>
                  </div>
                  <span className="text-xs font-bold tracking-wider" style={{ color: exp.featured ? 'rgba(255,255,255,0.65)' : 'var(--color-text-muted)' }}>
                    {exp.year}
                  </span>
                </div>

                <div className="p-6 md:p-8" style={{ background: 'var(--color-surface)' }}>
                  <div className="grid gap-8 lg:grid-cols-[260px_1fr_180px]">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--color-accent)' }}>Rôle</p>
                      <p className="text-sm font-semibold leading-6">{exp.role}</p>
                      <p className="mt-4 text-sm leading-6" style={{ color: 'var(--color-text-muted)' }}>{exp.description}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--color-accent)' }}>Actions PM</p>
                      <ul className="space-y-2">
                        {exp.actions.map((action) => (
                          <li key={action} className="flex items-start gap-2 text-xs leading-5" style={{ color: 'var(--color-text-muted)' }}>
                            <CheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--color-accent)' }}>Stack</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded px-2.5 py-1 text-[11px] font-medium"
                            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* COMPÉTENCES */}
        <div className="mt-24">
          <SectionHeader number="03" label="Compétences" title="Les outils d'une cheffe de projet technique." />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pmSkills.map((skill) => (
              <div key={skill.label} className="rounded p-5" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                <p className="text-sm font-black mb-2">{skill.label}</p>
                <p className="text-xs leading-5" style={{ color: 'var(--color-text-muted)' }}>{skill.tools}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded p-6" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
            <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: 'var(--color-accent)' }}>Culture technique — mon différenciateur</p>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span key={tech} className="rounded px-3 py-1.5 text-xs font-semibold" style={{ background: 'var(--color-surface-2)', border: '1px solid var(--color-border-s)', color: 'var(--color-text-muted)' }}>
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6" style={{ color: 'var(--color-text-muted)' }}>
              Je ne suis pas la cheffe de projet qui &ldquo;délègue et attend&rdquo;. Je comprends ce que font les développeurs, je lis leurs pull requests, et je sais quand un ticket est mal rédigé ou sous-estimé.
            </p>
          </div>
        </div>

        {/* FORMATION */}
        <div className="mt-24">
          <SectionHeader number="04" label="Formation" title="Apprendre, comprendre, progresser." />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {formations.map((f, i) => (
              <motion.article
                key={f.degree}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded p-7"
                style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-bold uppercase tracking-wider rounded px-3 py-1" style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)', border: '1px solid rgba(199,64,64,0.2)' }}>{f.year}</span>
                  <GraduationCap className="h-5 w-5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                </div>
                <h3 className="mt-5 text-xl font-black leading-tight">{f.degree}</h3>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--color-text-muted)' }}>{f.school}</p>
                <p className="mt-4 text-sm leading-6" style={{ color: 'var(--color-text-muted)' }}>{f.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-28 text-center"
        >
          <p className="font-display text-[clamp(3rem,8vw,8rem)] font-black italic leading-[.85] tracking-tight">
            Projet.{' '}
            <span style={{ color: 'var(--color-accent)' }}>Équipe.</span>
            {' '}Livraison.
          </p>
          <div className="mx-auto mt-6 h-[3px] w-16" style={{ background: 'var(--color-accent)' }} />
        </motion.div>
      </div>
    </section>
  )
}

function SectionHeader({ number, label, title }: { number: string; label: string; title: string }) {
  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <span className="font-display text-5xl font-black select-none" style={{ color: 'var(--color-surface-2)' }}>{number}</span>
        <div>
          <p className="section-label">{label}</p>
          <div className="mt-1.5 h-[2px] w-10" style={{ background: 'var(--color-accent)' }} />
        </div>
      </div>
      <h2 className="font-display text-4xl font-bold italic leading-tight tracking-tight md:text-5xl">{title}</h2>
    </div>
  )
}
