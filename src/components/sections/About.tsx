import { motion } from 'framer-motion'
import { GraduationCap, CheckCircle } from 'lucide-react'

const experiences = [
  {
    year: '2024—2026',
    period: 'Janv. 2024 — Oct. 2026',
    company: 'CashNow',
    location: 'Boulogne-Billancourt',
    type: 'SaaS · Fintech · Start-up',
    role: "Alternance — Développeuse Full-Stack & Coordination Projet",
    description: "Dans un environnement Agile, j'ai géré le backlog Jira, animé les cérémonies de sprint, rédigé les spécifications et fiches de test, et assuré la coordination entre les besoins clients et les priorités de développement — tout en continuant à contribuer techniquement.",
    actions: [
      "Backlog Jira : structuration en épics, stories, sous-tâches avec estimation",
      "Cérémonies Agile : daily, sprint planning, rétro, démo bi-mensuelle",
      "Recette : fiches de test rédigées et validées avant chaque MEP",
      "Priorisation des tickets selon les besoins clients et les contraintes techniques",
      "Documentation Confluence : specs, comptes-rendus, guides utilisateur",
      "Budget API : intégration du coût des appels externes dans la planification",
    ],
    stack: ['Jira', 'Confluence', 'Agile', 'PHP', 'Symfony', 'React', 'Docker'],
    color: '#b6a2d9',
    featured: false,
  },
  {
    year: '2022—2023',
    period: 'Sept. 2022 — Juil. 2023',
    company: 'Azgar Promotion',
    location: 'Espagne',
    type: "Immobilier · Hôtellerie",
    role: "Alternance — Développeuse Full-Stack & Référente Projet",
    description: "En binôme de développement dans un contexte multiculturel, j'ai structuré la gestion du projet de bout en bout : spécifications fonctionnelles, planning, reporting hebdomadaire, budget hébergement, et démos client — avec une vraie responsabilité sur l'ensemble du produit.",
    actions: [
      "Rédaction des spécifications fonctionnelles et techniques",
      "Animation de 2 dailys par semaine — 10 mois de suivi continu",
      "Trello : découpage en tâches, priorisation, suivi hebdomadaire",
      "Reporting d'avancement et démo des livrables avant mise en ligne",
      "Choix de l'hébergement selon les contraintes budgétaires client",
      "Développement et intégration Stripe dans l'enveloppe budgétaire définie",
    ],
    stack: ['Trello', 'Laravel', 'React', 'TypeScript', 'MySQL', 'Stripe'],
    color: '#f1b095',
    featured: false,
  },
  {
    year: '2025—2026',
    period: 'Jan. 2025 — Juin 2026',
    company: 'DynamicSpace',
    location: "Projet de fin d'études · Epitech",
    type: "B2B SaaS · Réalité Augmentée",
    role: "Cheffe de Projet — Équipe de 8 développeurs · 18 mois",
    description: "Chef d'orchestre sur 18 mois d'un projet B2B SaaS innovant. J'ai managé une équipe de 8 développeurs, structuré le projet de A à Z (WBS, PBS, risques, budget, jalons académiques), et piloté jusqu'au pitch validé et voté par des professionnels de l'industrie.",
    actions: [
      "Management d'une équipe de 8 développeurs : dailys, réunions de suivi, arbitrages",
      "WBS + PBS : découpage exhaustif du périmètre sur 18 mois",
      "Jira : rédaction des tickets, étiquettes, estimation et attribution des tâches",
      "Registre de risques avec probabilité, impact et plan de mitigation",
      "Tableau de bord d'avancement Confluence mis à jour en temps réel",
      "Gestion du budget hébergement et cadrage financier complet du projet",
      "Étude de marché + pitch validé et voté par des professionnels",
      "Cahier des charges, spécifications, normes de dev, stratégie de tests",
    ],
    stack: ['Jira', 'Confluence', 'Scrum Master', 'React', 'TypeScript', 'Python', 'Django', 'Three.js', 'PostgreSQL'],
    color: '#e98b9b',
    featured: true,
  },
]

const pmSkills = [
  { label: 'Cadrage & spécifications', tools: "Cahier des charges · User Stories · Specs fonctionnelles" },
  { label: 'Backlog & priorisation', tools: "MoSCoW · Jira · Estimation · Épics & Stories" },
  { label: 'Pilotage Agile', tools: "Scrum · Daily · Sprint Planning · Rétrospective · Démo" },
  { label: 'Suivi & reporting', tools: "Tableau de bord · Jalons · KPIs · Confluence" },
  { label: 'Gestion des risques', tools: "Registre des risques · Probabilité · Impact · Mitigation" },
  { label: 'Budget & hébergement', tools: "Comparatif · Plan financier · Contingence · ROI" },
  { label: 'Recette & livraison', tools: "Fiches de test · MEP · Tests fonctionnels · Validation" },
  { label: "Coordination d'équipe", tools: "Management · Communication · Arbitrage · Animation" },
]

const techCulture = ['React', 'TypeScript', 'PHP · Symfony', 'Python · Django', 'Java · Spring', 'SQL', 'Git', 'Docker']

const formations = [
  {
    year: '2023 – 2026',
    degree: 'Pre-MSc & MSc Pro — Expert IA / Data (Bac+5)',
    school: 'Epitech · Le Kremlin-Bicêtre',
    detail: "Trois ans à Epitech, centrés sur le développement informatique et la conception logicielle. Approche pratique par projets évalués par des professionnels. Master en IA et Big Data — avec DynamicSpace comme projet de fin d'études de 18 mois.",
    color: '#f39a62',
    tone: '#b85c2b',
  },
  {
    year: '2021 – 2023',
    degree: 'BTS SIO — option SLAM (Bac+2)',
    school: 'ORT Daniel Mayer · Montreuil',
    detail: "Les bases du développement logiciel : PHP, Java, algorithmes, SQL, conception d'applications. En deuxième année, alternance chez Azgar Promotion — première expérience de gestion de projet autonome dans un contexte international.",
    color: '#b6a2d9',
    tone: '#72589e',
  },
]

const kw = (s: string) => `<span style="color:#89b4fa">${s}</span>`
const fn = (s: string) => `<span style="color:#a6e3a1">${s}</span>`
const cl = (s: string) => `<span style="color:#f38ba8">${s}</span>`
const va = (s: string) => `<span style="color:#fab387">${s}</span>`
const st = (s: string) => `<span style="color:#f9e2af">${s}</span>`
const cm = (s: string) => `<span style="color:#6c7086">${s}</span>`
const tx = (s: string) => `<span style="color:#cdd6f4">${s}</span>`

const PHP_CODE = [
  `<span style="color:#636da6">&lt;?php</span>`,
  ``,
  `${kw('class')} ${cl('ProjetController')}`,
  `${tx('{')}`,
  `    ${kw('private string')} ${va('$nom')}    ${tx("= '")}${st('Liora Toledano')}${tx("';")}`,
  `    ${kw('private string')} ${va('$profil')} ${tx("= '")}${st('Cheffe de Projet IT')}${tx("';")}`,
  ``,
  `    ${cm('// background full-stack = atout différenciant')}`,
  `    ${kw('public function')} ${fn('status')}${tx('(): array')}`,
  `    ${tx('{')}`,
  `        ${kw('return')} ${tx('[')}`,
  `            ${tx("'")}${fn('disponible')}${tx("'")} ${tx('=>')} ${kw('true')}${tx(',')}`,
  `            ${tx("'")}${fn('contrat')}${tx("'")}    ${tx("=> '")}${st('CDI')}${tx("',")}`,
  `            ${tx("'")}${fn('atout')}${tx("'")}     ${tx("=> '")}${st('Tech + PM')}${tx("',")}`,
  `            ${tx("'")}${fn('localisation')}${tx("'")} ${tx("=> '")}${st('Paris')}${tx("',")}`,
  `        ${tx('];')}`,
  `    ${tx('}')}`,
  `${tx('}')}`,
].join('\n')

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#fffaf7] py-24 md:py-32">
      <div className="absolute left-[-160px] top-[25%] h-[380px] w-[380px] rounded-full bg-[#b6a2d9]/10 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-[8%] right-[-100px] h-[320px] w-[320px] rounded-full bg-[#f1b095]/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
        <SectionIntro number="01" eyebrow="PROFIL" title="Penser. Coordonner. Livrer." />

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border bg-white/70 p-7 lg:col-span-7 md:p-10"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <p className="text-xl font-semibold leading-8 md:text-2xl">
              Cheffe de Projet IT avec un{' '}
              <b className="text-[#443744]">background full-stack</b> — un profil rare à l&apos;intersection du technique et de l&apos;organisationnel.
            </p>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              <p className="text-base leading-7" style={{ color: 'var(--color-text-muted)' }}>
                Après un <b className="text-[#443744]">Master à Epitech Paris</b>, quatre ans d&apos;alternance en environnement Agile m&apos;ont permis de développer une double compétence : je code, et je pilote. Je comprends les contraintes des développeurs — et je les traduis en valeur pour le métier.
              </p>
              <p className="text-base leading-7" style={{ color: 'var(--color-text-muted)' }}>
                J&apos;ai géré des <b className="text-[#443744]">backlogs, animé des cérémonies Agile</b>, rédigé des spécifications, structuré des plans de risques et piloté un projet de 18 mois avec une équipe de 8 développeurs — de la conception au pitch professionnel.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, rotate: 1 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 1 }}
            viewport={{ once: true }}
            whileHover={{ rotate: -1, y: -5 }}
            className="relative overflow-hidden rounded-[2rem] lg:col-span-5"
            style={{ background: '#1e1e2e' }}
          >
            <div className="flex items-center gap-2 px-5 py-3.5" style={{ borderBottom: '1px solid rgba(255,255,255,.07)' }}>
              <span className="h-3 w-3 rounded-full bg-[#e98b9b]" />
              <span className="h-3 w-3 rounded-full bg-[#f1b095]" />
              <span className="h-3 w-3 rounded-full bg-[#b9d8c4]" />
              <span className="ml-3 text-[11px] font-mono text-white/30">ProjetController.php</span>
            </div>
            <pre
              className="overflow-x-auto p-6 text-[12.5px] leading-[1.85] font-mono md:p-8 md:text-[13px]"
              dangerouslySetInnerHTML={{ __html: PHP_CODE }}
            />
          </motion.div>
        </div>

        {/* EXPÉRIENCES */}
        <div className="mt-28">
          <SectionIntro number="02" eyebrow="EXPÉRIENCE" title="Chaque mission, un projet à piloter." />

          <div className="relative mt-14 space-y-7">
            <div className="absolute bottom-5 left-[18px] top-5 hidden w-px bg-gradient-to-b from-[#b6a2d9] via-[#f1b095] to-[#e98b9b] md:block" />

            {experiences.map((experience, index) => (
              <motion.article
                key={experience.company}
                initial={{ opacity: 0, x: index % 2 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative md:pl-14"
              >
                <span className="absolute left-[11px] top-10 hidden h-4 w-4 rounded-full border-4 border-[#fffaf7] md:block" style={{ background: experience.color }} />

                <motion.div
                  whileHover={{ y: -5, rotate: index % 2 ? 0.35 : -0.35 }}
                  className="rounded-[2rem] border bg-white/72 p-6 shadow-[0_18px_55px_rgba(68,55,68,.06)] md:p-8"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  {experience.featured && (
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-widest" style={{ background: `${experience.color}18`, color: experience.color }}>
                      ★ Projet phare — 18 mois · 8 développeurs
                    </div>
                  )}

                  <div className="grid gap-6 lg:grid-cols-[140px_1fr_200px]">
                    <div>
                      <p className="text-3xl font-black" style={{ color: experience.color }}>{experience.year}</p>
                      <p className="mt-2 text-xs leading-5" style={{ color: 'var(--color-text-muted)' }}>{experience.period}</p>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-black">{experience.company}</h3>
                        <span className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider" style={{ color: experience.color, background: `${experience.color}18` }}>{experience.location}</span>
                        <span className="rounded-full border px-2 py-0.5 text-[10px] text-[#9d8e9d]" style={{ borderColor: 'var(--color-border)' }}>{experience.type}</span>
                      </div>
                      <p className="mt-2 text-sm font-semibold" style={{ color: 'var(--color-text-muted)' }}>{experience.role}</p>
                      <p className="mt-4 max-w-2xl text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>{experience.description}</p>

                      <ul className="mt-4 space-y-1.5">
                        {experience.actions.map((action) => (
                          <li key={action} className="flex items-start gap-2 text-xs leading-5" style={{ color: 'var(--color-text-muted)' }}>
                            <CheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: experience.color }} />
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="mb-3 text-[10px] font-bold uppercase tracking-[.18em]">Outils & Stack</p>
                      <div className="flex flex-wrap gap-2">
                        {experience.stack.map((item) => (
                          <span key={item} className="rounded-full border bg-white px-2.5 py-1.5 text-[11px] font-medium" style={{ borderColor: 'var(--color-border)' }}>{item}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* ACCROCHE */}
        <div className="relative mt-28 overflow-hidden rounded-[2.5rem] p-6 text-white sm:p-8 md:p-14 lg:p-20" style={{ background: '#443744' }}>
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[45px] border-white/5" />
          <div className="absolute bottom-[-130px] left-[30%] h-72 w-72 rounded-full bg-[#b6a2d9]/20 blur-3xl" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#f1b095]">UN PROFIL HYBRIDE</p>
            <h3 className="mt-5 max-w-3xl text-5xl font-black leading-[.9] tracking-[-.04em] md:text-7xl">
              La technique me crédibilise. La gestion me différencie.
            </h3>
          </div>
        </div>

        {/* COMPÉTENCES PM */}
        <div className="mt-28">
          <SectionIntro number="03" eyebrow="COMPÉTENCES" title="Les outils d'une cheffe de projet technique." />

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <div className="rounded-[2rem] border bg-white/70 p-7 md:col-span-2 md:p-9" style={{ borderColor: 'var(--color-border)' }}>
              <p className="mb-2 text-[10px] font-black uppercase tracking-[.18em] text-[#b6a2d9]">Gestion de projet</p>
              <h3 className="mb-7 text-3xl font-black">Méthodes & pilotage</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {pmSkills.map((skill) => (
                  <div key={skill.label} className="rounded-2xl border bg-white p-4" style={{ borderColor: 'var(--color-border)' }}>
                    <p className="text-sm font-black text-[#443744]">{skill.label}</p>
                    <p className="mt-1.5 text-xs leading-5 text-[#9d8e9d]">{skill.tools}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border bg-white/70 p-7 md:p-9" style={{ borderColor: 'var(--color-border)' }}>
              <p className="mb-2 text-[10px] font-black uppercase tracking-[.18em] text-[#e98b9b]">Différenciateur</p>
              <h3 className="mb-5 text-3xl font-black">Culture technique</h3>
              <div className="flex flex-wrap gap-2">
                {techCulture.map((tech) => (
                  <span key={tech} className="rounded-full border bg-white px-3.5 py-2 text-xs font-semibold" style={{ borderColor: 'var(--color-border)' }}>{tech}</span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>
                Je ne suis pas la cheffe de projet qui &ldquo;délègue et attend&rdquo;. Je comprends ce que font les développeurs, je lis leurs pull requests, et je sais quand un ticket est mal rédigé ou sous-estimé.
              </p>
            </div>

            <div className="rounded-[2rem] border bg-white/70 p-7 md:p-9" style={{ borderColor: 'var(--color-border)' }}>
              <p className="mb-2 text-[10px] font-black uppercase tracking-[.18em] text-[#f39a62]">Outils PM</p>
              <h3 className="mb-5 text-3xl font-black">Mon écosystème</h3>
              <div className="flex flex-wrap gap-2">
                {['Jira', 'Confluence', 'Trello', 'Notion', 'Miro', 'Monday.com', 'Figma', 'Draw.io', 'Excel', 'PowerPoint', 'Power BI'].map((tool) => (
                  <span key={tool} className="rounded-full border bg-white px-3.5 py-2 text-xs font-semibold" style={{ borderColor: 'var(--color-border)' }}>{tool}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FORMATION */}
        <div className="mt-28">
          <SectionIntro number="04" eyebrow="FORMATION" title="Apprendre, comprendre, progresser." />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {formations.map((formation, index) => (
              <motion.article
                key={formation.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -6, rotate: index % 2 ? 0.4 : -0.4 }}
                className="relative overflow-hidden rounded-[2rem] border bg-white p-7 shadow-[0_18px_55px_rgba(68,55,68,.06)] md:p-9"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full" style={{ background: formation.color, opacity: 0.22 }} />
                <div className="relative flex items-start justify-between gap-5">
                  <span className="rounded-full px-3.5 py-2 text-xs font-black" style={{ color: formation.tone, background: `${formation.color}20` }}>{formation.year}</span>
                  <GraduationCap className="h-6 w-6" style={{ color: formation.color }} />
                </div>
                <h3 className="relative mt-8 max-w-lg text-2xl font-black leading-tight md:text-3xl">{formation.degree}</h3>
                <p className="relative mt-2 text-sm font-bold" style={{ color: 'var(--color-text-muted)' }}>{formation.school}</p>
                <p className="relative mt-4 max-w-lg text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>{formation.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <p className="font-display text-[clamp(3rem,8vw,8rem)] font-black leading-[.82] tracking-[-.065em]">
            PROJET.
            <br />
            <span className="text-gradient">ÉQUIPE.</span> LIVRAISON.
          </p>
          <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-[#f1b095]" />
        </motion.div>
      </div>
    </section>
  )
}

function SectionIntro({ number, eyebrow, title }: { number: string; eyebrow: string; title: string }) {
  return (
    <div className="flex items-end justify-between gap-8">
      <div>
        <p className="mb-3 text-xs font-black uppercase tracking-[.2em] text-[#e27e43]">{number} / {eyebrow}</p>
        <h2 className="font-display max-w-4xl text-4xl font-black leading-[.95] tracking-[-.045em] md:text-6xl">{title}</h2>
      </div>
      <span className="hidden text-sm font-semibold md:block" style={{ color: 'var(--color-text-muted)' }}>scroll ↘</span>
    </div>
  )
}
