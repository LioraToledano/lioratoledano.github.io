import { motion, useInView } from 'framer-motion'
import { GraduationCap, FileText, ShieldAlert, Wallet, ListOrdered, Repeat, Users, BarChart3, CheckCircle2 } from 'lucide-react'
import { useRef, useEffect, useState } from 'react'
import { SectionHeader } from '../ui/SectionHeader'

function AnimatedNumber({ value, color }: { value: string; color: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const isInView = useInView(ref, { once: true })
  const [display, setDisplay] = useState('0')
  const num = parseInt(value, 10)
  const isNumeric = !isNaN(num)

  useEffect(() => {
    if (!isInView || !isNumeric) { setDisplay(value); return }
    let start = 0
    const duration = 900
    const step = Math.ceil(num / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= num) { setDisplay(String(num)); clearInterval(timer) }
      else setDisplay(String(start))
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, num, isNumeric, value])

  return (
    <p ref={ref} className="font-display text-4xl font-black leading-none" style={{ color }}>{display}</p>
  )
}

const experiences = [
  {
    id: 'dynamicspace',
    year: '2025 — 2026',
    company: 'DynamicSpace',
    logo: '/logo-dynamicspace.png',
    gradient: 'linear-gradient(135deg, #F7DEE3 0%, #EBD9EE 100%)',
    gradientDark: 'linear-gradient(135deg, #3A2432 0%, #2E2238 100%)',
    location: "Projet de fin d'études · Epitech",
    type: "Réalité augmentée · 18 mois",
    role: "Cheffe de Projet — Équipe de 8 développeurs",
    journey: 'chef-de-projet',
    color: 'var(--color-accent-text)',
    colorLight: 'var(--color-accent-light)',
    description: "DynamicSpace offre la possibilité de visualiser un meuble en réalité augmentée, directement dans son intérieur, avant même de l'acheter. Pensée pour les enseignes d'ameublement et les professionnels de l'immobilier, la solution leur donne accès à cette expérience sans mobiliser d'équipe dédiée ni investir dans un développement sur mesure : quelques lignes de code suffisent pour l'intégrer à leur site. Mené sur 18 mois dans le cadre de mon projet de fin d'études à Epitech, rythmé par des sprints de trois semaines, avec une équipe de 8 développeurs et sans aucun financement externe, le projet a été présenté puis validé par un jury de professionnels du secteur.",
    stats: [
      { n: '8', label: 'Dévs managés' },
      { n: '18', label: 'Mois' },
      { n: '6', label: 'jalons à respecter' },
    ],
    actions: [
      "De la première réunion au pitch final, j'ai tout tenu : l'équipe, le planning, les documents, les décisions — interlocutrice principale auprès des évaluateurs et jurys.",
      "Animation des réunions et dailys, avec un compte rendu rédigé sur Confluence après chaque séance",
      "Toute la documentation projet rédigée : CDC officiel, spécifications fonctionnelles et techniques, DOD, normes de développement, stratégie de tests, validation des maquettes et du parcours utilisateur sur Figma, WBS / PBS / OBS, registre des risques.",
      "Suivi des KPIs projet dans Jira : tickets rédigés, estimés, assignés — chaque développeur savait ce qu'il devait livrer et pour quand",
      "Étude de marché et dossier de pitch réalisés sur Notion et Canva — présentés et validés par des professionnels de l'industrie",
      "Un projet en 3D demande de stocker beaucoup de modèles et d'images, et ce stockage a un coût : gestion du budget hébergement et choix entre coût et fonctionnalités tout au long du projet",
    ],
    methods: ['Agile', 'Cahier des charges', 'WBS / PBS / OBS', 'Gestion des risques', 'Definition of Done', 'Stratégie de tests', 'Suivi des KPIs', 'Budget'],
    tools: ['Jira', 'Confluence', 'Figma', 'Notion', 'Canva'],
    featured: true,
  },
  {
    id: 'cashnow',
    year: '2024 — 2026',
    company: 'CashNow',
    logo: '/logo-cashnow.png',
    gradient: 'linear-gradient(135deg, #E6DCF3 0%, #D9E5F6 100%)',
    gradientDark: 'linear-gradient(135deg, #2D2542 0%, #212B40 100%)',
    location: 'Boulogne-Billancourt',
    type: "SaaS · Fintech · Start-up · 33 mois",
    role: "Cheffe de projet technique & Développeuse Full-Stack",
    journey: 'transition',
    color: 'var(--color-plum)',
    colorLight: 'var(--color-plum-light)',
    description: "CashNow édite un logiciel SaaS de recouvrement de créances et de gestion du risque client : relances automatisées, suivi des promesses de paiement, gestion des litiges et tableaux de bord pour aider les entreprises à se faire payer plus vite. J'y ai rejoint une start-up Agile à fort rythme en tant que développeuse, tout en endossant progressivement un rôle de coordination projet : backlog, cérémonies et recette.",
    stats: [
      { n: '33', label: 'Mois' },
      { n: '2 sem', label: 'Sprints' },
      { n: '5', label: 'Dailys / sem.' },
    ],
    actions: [
      "Sprints de 2 semaines, parfois plus pour les grosses fonctionnalités et les problèmes d'architecture : planning, estimation, priorisation et attribution des tickets",
      "Short daily les lundis, mercredis et vendredis : un point rapide sur l'avancement et les blocages",
      "Big daily le mardi avant la mise en production et le jeudi après, avec plus de participants : un format plus long pour approfondir les sujets, arbitrer et lever les blocages",
      "Rétrospective à chaque fin de sprint : ce qui a fonctionné, ce qu'on améliore pour le suivant",
      "À mon arrivée, nous avons commencé sur Trello, puis migré vers Jira pour une gestion plus en profondeur : epics, stories, sous-tâches. Chaque ticket est étiqueté, estimé, chronométré et accompagné d'une liste de cases à cocher pour voir ce qui est prioritaire et ce qu'il reste à faire",
      "Suivi des tickets en production : mise en production tous les mercredis soir par l'équipe de développement, correctifs urgents entre les sprints pour les bugs critiques",
      "Phase de test sur l'environnement de pré-production, à partir de cas d'usage, avant chaque mise en production",
      "Tutoriel détaillé rédigé pour guider les tests pas à pas",
    ],
    methods: ['Agile / Scrum', 'Sprints de 2 semaines', 'Rétrospectives', 'Priorisation MoSCoW', 'Recette en pré-production', 'Budget API'],
    tools: ['Jira', 'Confluence', 'Trello'],
    featured: false,
  },
  {
    id: 'azgar',
    year: '2022 — 2023',
    company: 'Azgar Promotion',
    logo: '/logo-azgar.webp',
    gradient: 'linear-gradient(135deg, #FCE5D3 0%, #F8D9DE 100%)',
    gradientDark: 'linear-gradient(135deg, #3A2A28 0%, #38262F 100%)',
    location: 'Espagne',
    type: "Immobilier · Hôtellerie · 10 mois",
    role: "Référente Projet",
    journey: 'debut',
    color: 'var(--color-orange-text)',
    colorLight: 'var(--color-orange-light)',
    description: "Azgar Promotion, promoteur immobilier espagnol, souhaitait lancer sa propre plateforme de réservation hôtelière. Dans un contexte multiculturel, j'ai piloté ce projet de bout en bout, du recueil des besoins jusqu'à la mise en production : cadrage, organisation du travail, priorisation, suivi de l'avancement et coordination des tests. Ma première expérience complète de gestion de projet.",
    stats: [
      { n: '10', label: 'Mois' },
      { n: '2 ×', label: 'Points / sem.' },
      { n: '0', label: 'Bug critique' },
    ],
    actions: [
      "Recueil et analyse des besoins, puis rédaction des spécifications fonctionnelles et techniques qui ont servi de référence tout au long du projet",
      "Pilotage du projet sur Trello : découpage des tâches et priorisation du backlog",
      "Animation des rituels Agile, avec deux points d'équipe par semaine pour faire le point sur l'avancement et lever les blocages",
      "Suivi de l'avancement et reporting régulier",
      "Démonstration des livrables à chaque étape clé du projet",
      "Coordination des phases de tests, jusqu'à la validation et la mise en production",
      "Proposition d'améliorations fonctionnelles et de recommandations UX pour rendre le parcours de réservation plus simple et plus fluide",
    ],
    methods: ['Recueil des besoins', 'Spécifications fonctionnelles et techniques', 'Rituels Agile', 'Priorisation du backlog', 'Recommandations UX', 'Coordination des tests'],
    tools: ['Trello', 'Kanban', 'Figma'],
    featured: false,
  },
]

const skillPhases = [
  {
    phase: 'Cadrer',
    text: 'var(--color-accent-text)',
    bar: 'var(--color-accent)',
    light: 'var(--color-accent-light)',
    skills: [
      { icon: FileText, label: 'Cadrage & spécifications', tools: ['Cahier des charges', 'User stories', 'Spécifications fonctionnelles'] },
      { icon: ShieldAlert, label: 'Gestion des risques', tools: ['Registre des risques', 'Probabilité', 'Impact', 'Mitigation'] },
      { icon: Wallet, label: 'Budget & hébergement', tools: ['Comparatif', 'Plan financier', 'Contingence'] },
    ],
  },
  {
    phase: 'Piloter',
    text: 'var(--color-plum)',
    bar: 'var(--color-plum)',
    light: 'var(--color-plum-light)',
    skills: [
      { icon: ListOrdered, label: 'Backlog & priorisation', tools: ['MoSCoW', 'Jira', 'Estimation', 'Epics & stories'] },
      { icon: Repeat, label: 'Pilotage Agile', tools: ['Scrum', 'Daily', 'Sprint planning', 'Rétrospective'] },
      { icon: Users, label: "Coordination d'équipe", tools: ['Management', 'Communication', 'Arbitrage', 'Animation'] },
    ],
  },
  {
    phase: 'Livrer',
    text: 'var(--color-orange-text)',
    bar: 'var(--color-orange)',
    light: 'var(--color-orange-light)',
    skills: [
      { icon: BarChart3, label: 'Suivi & reporting', tools: ['Tableau de bord', 'Jalons', 'KPIs', 'Confluence'] },
      { icon: CheckCircle2, label: 'Recette & livraison', tools: ['Fiches de test', 'Tests fonctionnels', 'Validation MEP'] },
    ],
  },
]

const formations = [
  {
    year: '2023 – 2026',
    degree: "MSc Pro — Architecte de systèmes d'information",
    school: 'Epitech · Le Kremlin-Bicêtre · Titre RNCP niveau 7 (Bac+5)',
    detail: "Un cursus de trois ans fondé sur la pédagogie par projets : travail en équipe, respect des délais et présentation des livrables devant des professionnels. C'est dans ce cadre que j'ai piloté DynamicSpace, mon projet de fin d'études de 18 mois, en tant que cheffe de projet. À Epitech, la piscine m'a appris à travailler vite, en autonomie, et à m'organiser sous forte contrainte de temps. C'est un réflexe que je garde en gestion de projet.",
    pm: ['Pilotage de DynamicSpace', 'Équipe de 8 développeurs', 'Soutenances devant des professionnels', 'Tableaux de gestion de projet tenus à jour pour chaque projet, sur 3 ans'],
  },
  {
    year: '2021 – 2023',
    degree: 'BTS SIO — option SLAM (Bac+2)',
    school: 'ORT Daniel Mayer · Montreuil',
    detail: "Une formation pour comprendre comment se construit une application : analyse des besoins, conception et cycle de vie d'un projet logiciel. En alternance chez Azgar Promotion, j'y ai mené ma première gestion de projet autonome, dans un contexte international.",
    pm: ['Analyse des besoins', "Cycle de vie d'un projet", 'Premier projet piloté en alternance'],
  },
]

const journeyLabels: Record<string, { label: string; tag: string }> = {
  'chef-de-projet': { label: '★ Projet phare', tag: 'Cheffe de Projet' },
  'transition': { label: '→ Montée en responsabilité', tag: 'Double rôle' },
  'debut': { label: '◎ Premiers pas', tag: 'Référente Projet' },
}

export function About() {
  return (
    <section id="about" className="pt-24 pb-3 md:pt-32 md:pb-3" style={{ background: 'var(--color-bg)' }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">

        {/* INTRO */}
        <SectionHeader
          number="01"
          label="Profil"
          title={
            <span className="italic">
              Penser.{' '}
              <span style={{ color: 'var(--color-accent-text)' }}>Coordonner.</span>
              {' '}<span style={{ color: 'var(--color-orange-text)' }}>Accompagner.</span>
            </span>
          }
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl p-6 sm:p-8"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
          >
            <p className="text-lg font-semibold leading-7 sm:text-xl sm:leading-8">
              Après un Master en informatique à Epitech Paris et quatre ans d&apos;expérience en environnement Agile, mêlant coordination de projets et développement web, une évidence s&apos;est imposée : ce qui m&apos;anime, c&apos;est d&apos;organiser, fédérer une équipe et mener une mission à sa réussite.
            </p>
            <p className="mt-5 text-lg font-semibold leading-7 sm:text-xl sm:leading-8">
              Mon bagage technique est un véritable atout : je parle le langage des développeurs, je comprends leurs contraintes et je fais le lien entre les équipes techniques et les besoins métier.
            </p>
            <p className="mt-4 text-lg font-semibold leading-7 sm:text-xl sm:leading-8">
              Aujourd&apos;hui <span style={{ color: 'var(--color-accent-text)' }}>cheffe de projet</span>, je mets à profit cette double culture pour piloter des projets de bout en bout.
            </p>
          </motion.div>

          {/* Chiffres clés — simple et percutant */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="overflow-hidden rounded-2xl"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-s)' }}
          >
            <div className="px-6 py-5" style={{ borderBottom: '1px solid var(--color-border)', background: 'var(--color-surface-2)' }}>
              <p className="section-label">En chiffres</p>
            </div>

            <div className="grid grid-cols-2 gap-px" style={{ background: 'var(--color-border)' }}>
              {[
                { n: '3', label: 'projets pilotés', color: 'var(--color-accent-text)' },
                { n: '8', label: 'développeurs managés', color: 'var(--color-plum)' },
                { n: '18', label: 'mois sur DynamicSpace', color: 'var(--color-orange-text)' },
                { n: '33', label: 'mois sur CashNow', color: 'var(--color-plum)' },
                { n: '10', label: 'mois sur Azgar Promotion', color: 'var(--color-orange-text)' },
                { n: 'A→Z', label: 'cycle de vie maîtrisé', color: 'var(--color-accent-text)' },
              ].map((s) => (
                <div key={s.label} className="p-6" style={{ background: 'var(--color-surface)' }}>
                  <AnimatedNumber value={s.n} color={s.color} />
                  <p className="mt-2 text-xs font-semibold leading-5" style={{ color: 'var(--color-text-muted)' }}>{s.label}</p>
                </div>
              ))}
            </div>

            <div className="px-6 py-5" style={{ borderTop: '1px solid var(--color-border)' }}>
              <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--color-text-muted)' }}>Ma méthode au quotidien</p>
              <div className="flex flex-wrap gap-2">
                {['Cadrage', 'Jira & Confluence', 'Réunions de suivi', 'Recette', 'Livraison'].map((step, i) => (
                  <span
                    key={step}
                    className="rounded-full px-3 py-1 text-[11px] font-semibold"
                    style={{
                      background: ['var(--color-accent-light)', 'var(--color-plum-light)', 'var(--color-orange-light)', 'var(--color-accent-light)', 'var(--color-plum-light)'][i],
                      color: ['var(--color-accent-text)', 'var(--color-plum)', 'var(--color-orange-text)', 'var(--color-accent-text)', 'var(--color-plum)'][i],
                    }}
                  >
                    {step}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ACCROCHE */}
        <div className="mt-20 rounded-2xl px-6 py-10 sm:px-10 md:py-16 md:px-20" style={{ background: 'linear-gradient(135deg, var(--color-fill-accent) 0%, var(--color-fill-orange) 100%)', color: 'var(--color-on-fill)' }}>
          <p className="text-xs font-bold uppercase tracking-[.2em] mb-4">Cheffe de Projet</p>
          <h3 className="font-display text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
            Cadrage, pilotage,<br />accompagnement à la livraison.
          </h3>
        </div>

        {/* EXPÉRIENCES */}
        <div id="experience" className="mt-24 scroll-mt-24">
          <SectionHeader number="02" label="Expériences" />

          <div className="relative mt-10">
            <div
              className="absolute bottom-0 left-7 top-0 hidden w-px md:block"
              style={{ background: 'linear-gradient(to bottom, var(--color-accent), var(--color-plum), var(--color-orange))', opacity: 0.35 }}
              aria-hidden="true"
            />
            <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative md:pl-24"
              >
                <div
                  className="exp-grad absolute left-0 top-10 hidden h-14 w-14 items-center justify-center rounded-2xl font-display text-xl font-black md:flex"
                  style={{ ['--g' as string]: exp.gradient, ['--g-dark' as string]: exp.gradientDark, color: 'var(--ink)', border: '1px solid var(--glass-border)', boxShadow: '0 8px 24px rgba(184,117,128,0.18)' }}
                >
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div
                  className="overflow-hidden rounded-[28px] transition-shadow duration-300 hover:shadow-2xl"
                  style={{ border: '1px solid var(--color-border)', boxShadow: '0 12px 40px rgba(184,117,128,0.10)' }}
                >
                <div
                  className="exp-grad relative overflow-hidden p-5 sm:p-8"
                  style={{ ['--g' as string]: exp.gradient, ['--g-dark' as string]: exp.gradientDark }}
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-60"
                    style={{ backgroundImage: 'radial-gradient(circle, var(--grid-dot) 1px, transparent 1px)', backgroundSize: '18px 18px' }}
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full"
                    style={{ background: 'var(--glow)', filter: 'blur(40px)' }}
                    aria-hidden="true"
                  />

                  <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
                      <div
                        className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 sm:h-32 sm:w-32 sm:p-2"
                        style={{ boxShadow: '0 8px 24px rgba(58,36,51,0.10)' }}
                      >
                        <img src={exp.logo} alt={`Logo ${exp.company}`} className="max-h-full max-w-full object-contain" />
                      </div>
                      <div className="min-w-0">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span
                            className="rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider"
                            style={{ background: 'var(--glass-label)', color: 'var(--ink)' }}
                          >
                            {journeyLabels[exp.journey]?.label}
                          </span>
                          <span className="text-xs font-semibold" style={{ color: 'var(--ink-3)' }}>
                            {exp.year}
                          </span>
                        </div>
                        <h3 className="break-words font-display text-[1.75rem] font-black leading-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
                          {exp.company}
                        </h3>
                        <p className="mt-1 text-sm font-semibold sm:text-base" style={{ color: 'var(--ink-2)' }}>
                          {exp.role}
                        </p>
                        <p className="mt-1 text-xs" style={{ color: 'var(--ink-3)' }}>
                          {exp.location} · {exp.type}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:w-[360px] lg:shrink-0">
                      {exp.stats.map((s) => (
                        <div
                          key={s.label}
                          className="rounded-2xl px-2 py-3 text-center sm:px-3 sm:py-4"
                          style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)' }}
                        >
                          <p className="font-display text-2xl font-black leading-none sm:text-3xl" style={{ color: 'var(--ink)' }}>{s.n}</p>
                          <p className="mt-1.5 text-[10px] font-bold uppercase leading-tight tracking-wide" style={{ color: 'var(--ink-3)' }}>
                            {s.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 sm:p-6 md:p-8" style={{ background: 'var(--color-surface)' }}>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: exp.color }}>Contexte</p>
                    <p className="max-w-5xl text-[15px] leading-7 sm:text-base sm:leading-8" style={{ color: 'var(--color-text-muted)' }}>{exp.description}</p>
                  </div>

                  <div
                    className="mt-6 grid gap-5 rounded-2xl p-4 sm:p-5 md:grid-cols-[2fr_1fr] md:gap-8"
                    style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}
                  >
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: exp.color }}>Méthodes</p>
                        <div className="flex flex-wrap gap-2">
                          {exp.methods.map((m) => (
                            <span
                              key={m}
                              className="chip"
                              style={{ ['--chip' as string]: exp.color, ['--chip-bg' as string]: exp.colorLight }}
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: exp.color }}>Outils</p>
                        <div className="flex flex-wrap gap-2">
                          {exp.tools.map((tool) => (
                            <span
                              key={tool}
                              className="chip chip-tool"
                              style={{ ['--chip' as string]: exp.color }}
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                  </div>

                  <div className="mt-8 border-t pt-7" style={{ borderColor: 'var(--color-border)' }}>
                    <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: exp.color }}>Ce que j&apos;ai mis en place</p>
                    <ul className="grid gap-3 md:grid-cols-2">
                      {exp.actions.map((action, i) => (
                        <li
                          key={action}
                          className="flex items-start gap-3 rounded-2xl p-4 sm:gap-4 sm:p-5"
                          style={{ background: 'var(--color-surface-2)', border: '1px solid var(--color-border)' }}
                        >
                          <span className="w-8 shrink-0 font-display text-xl font-black leading-none sm:w-9 sm:text-2xl" style={{ color: exp.color }}>
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[15px] font-medium leading-6" style={{ color: 'var(--color-text)' }}>
                            {action}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                </div>
              </motion.article>
            ))}
            </div>
          </div>
        </div>

        {/* COMPÉTENCES PM */}
        <div className="mt-24">
          <SectionHeader
            number="03"
            label="Compétences"
            title={
              <span className="italic">
                Mes compétences <span style={{ color: 'var(--color-accent-text)' }}>clés.</span>
              </span>
            }
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {skillPhases.map((group, gi) => (
              <motion.div
                key={group.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: gi * 0.08 }}
                className="flex flex-col overflow-hidden rounded-[28px]"
                style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', boxShadow: '0 12px 40px rgba(184,117,128,0.08)' }}
              >
                <div className="flex items-center gap-3 px-6 py-5" style={{ background: group.light }}>
                  <span className="font-display text-3xl font-black leading-none" style={{ color: group.text }}>
                    {String(gi + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-2xl font-black italic" style={{ color: 'var(--color-text)' }}>
                    {group.phase}
                  </span>
                </div>
                <ul className="flex flex-1 flex-col gap-5 p-6">
                  {group.skills.map(({ icon: Icon, label, tools }) => (
                    <li key={label} className="flex gap-4">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{ background: group.light, color: group.text }}
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-base font-bold" style={{ color: 'var(--color-text)' }}>{label}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                              style={{ background: 'var(--color-surface-2)', color: 'var(--color-text-muted)' }}
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="h-1 w-full" style={{ background: group.bar }} aria-hidden="true" />
              </motion.div>
            ))}
          </div>

        </div>

        {/* FORMATION */}
        <div className="mt-24">
          <SectionHeader
            number="04"
            label="Formation"
            title={
              <span className="italic">
                Mon <span style={{ color: 'var(--color-accent-text)' }}>parcours.</span>
              </span>
            }
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {formations.map((f, i) => (
              <motion.article
                key={f.degree}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl p-7"
                style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-bold uppercase tracking-wider rounded-full px-3 py-1" style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent-text)', border: '1px solid var(--color-accent-glow)' }}>{f.year}</span>
                  <GraduationCap className="h-5 w-5 shrink-0" style={{ color: 'var(--color-accent-text)' }} />
                </div>
                <h3 className="mt-5 text-xl font-black leading-tight">{f.degree}</h3>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--color-text-muted)' }}>{f.school}</p>
                <p className="mt-4 text-sm leading-6" style={{ color: 'var(--color-text-muted)' }}>{f.detail}</p>
                <div className="mt-5 rounded-xl p-4" style={{ background: 'var(--color-accent-light)' }}>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-accent-text)' }}>Côté gestion de projet</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {f.pm.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                        style={{ background: 'var(--color-surface)', color: 'var(--color-text)' }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--color-accent-text)' }} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="font-display text-[clamp(2rem,4.5vw,3.75rem)] font-black italic leading-tight tracking-tight">
            Projet.{' '}
            <span style={{ color: 'var(--color-accent-text)' }}>Équipe.</span>
            {' '}<span style={{ color: 'var(--color-orange-text)' }}>Livraison.</span>
          </p>
          <div className="mx-auto mt-6 h-[3px] w-16" style={{ background: 'linear-gradient(90deg, var(--color-accent) 0%, var(--color-orange) 100%)' }} />
        </motion.div>
      </div>
    </section>
  )
}
