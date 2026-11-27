import { motion } from 'framer-motion'
import { CheckCircle, Users, Calendar, Layers } from 'lucide-react'

const cases = [
  {
    id: 'dynamicspace',
    number: '01',
    company: 'DynamicSpace',
    subtitle: "Projet de fin d'études · Epitech",
    type: "B2B SaaS · Réalité Augmentée · 18 mois",
    stats: [
      { icon: <Users className="h-3.5 w-3.5" />, label: "8 développeurs managés" },
      { icon: <Calendar className="h-3.5 w-3.5" />, label: "18 mois de pilotage" },
      { icon: <Layers className="h-3.5 w-3.5" />, label: "Pitch validé par des pros" },
    ],
    context: "DynamicSpace est un logiciel B2B pour les enseignes d'ameublement : permettre à leurs clients de visualiser un meuble du catalogue chez eux en réalité augmentée, sans développement spécifique. Projet libre de 18 mois, j'en suis la cheffe de projet dès le premier jour.",
    situation: "Équipe de 8 développeurs, sujet innovant, contraintes académiques strictes (jalons, rendus, évaluations), zéro financement externe. Le projet devait être livrable et pitché devant des professionnels de l'industrie.",
    actions: [
      { title: 'Cadrage initial', detail: "Cahier des charges, spécifications fonctionnelles et techniques, normes de développement, stratégie de tests — avant la première ligne de code." },
      { title: 'WBS + PBS', detail: "Découpage exhaustif du périmètre sur 18 mois : Work Breakdown Structure et Product Breakdown Structure pour planifier avec précision." },
      { title: "Management d'équipe", detail: "Dailys, réunions de suivi hebdomadaires, arbitrages en cas de blocage. Chaque développeur avait une vision claire de ses tâches dans Jira." },
      { title: 'Registre des risques', detail: "Identification des risques projet (technique, humain, financier, calendaire), avec probabilité, impact et plan de mitigation documentés sur Confluence." },
      { title: 'Budget & hébergement', detail: "Comparatif technique et financier de 3 solutions (VPS, PaaS, AWS Lightsail), réserve de contingence de 15%, arbitrage feature/coût à chaque sprint review." },
      { title: 'Étude de marché & pitch', detail: "Analyse de faisabilité, étude de marché sectorielle, pitch de lancement voté et validé par des professionnels de l'industrie." },
    ],
    outcome: "Projet livrable, pitch validé, équipe de 8 développeurs coordonnée sur 18 mois sans dépassement de jalons académiques.",
    methods: ['Scrum Master', 'Jira', 'Confluence', 'WBS / PBS', 'Registre des risques', 'Budget', "Étude de marché"],
  },
  {
    id: 'cashnow',
    number: '02',
    company: 'CashNow',
    subtitle: 'Alternance · Boulogne-Billancourt',
    type: "SaaS · Fintech · Start-up · 2 ans",
    stats: [
      { icon: <Users className="h-3.5 w-3.5" />, label: "Backlog géré au quotidien" },
      { icon: <Calendar className="h-3.5 w-3.5" />, label: "Sprints de 2 semaines" },
      { icon: <Layers className="h-3.5 w-3.5" />, label: "MEP coordinées en recette" },
    ],
    context: "CashNow est une plateforme SaaS de recouvrement de créances. Dans cet environnement Agile à fort rythme, j'ai tenu un double rôle : développeuse full-stack ET coordinatrice projet, avec une responsabilité croissante sur le backlog, les cérémonies et la recette.",
    situation: "Une start-up en croissance, des besoins clients qui évoluent vite, une équipe tech qui livre toutes les 2 semaines. Il fallait prioriser sans perdre de vue les contraintes techniques et les coûts d'infrastructure.",
    actions: [
      { title: 'Backlog Jira', detail: "Structuration en épics, stories et sous-tâches avec estimation en story points. Maintenance du backlog produit en lien avec les besoins clients remontés." },
      { title: 'Priorisation MoSCoW', detail: "Qualification des tickets en Must / Should / Could selon la valeur métier et les contraintes techniques — pour des sprints équilibrés et réalistes." },
      { title: 'Cérémonies Agile', detail: "Animation des dailys, sprint planning, rétrospectives et démos bi-mensuelles. Je facilitais les discussions et documentais les décisions." },
      { title: 'Recette & tests', detail: "Rédaction des fiches de test fonctionnelles, coordination de la validation métier avant chaque mise en production. Zéro MEP sans recette validée." },
      { title: 'Budget API', detail: "Audit des appels API externes coût/fonctionnalité. Alerte à l'équipe sur les fonctionnalités à fort impact budgétaire." },
      { title: 'Documentation Confluence', detail: "Spécifications techniques, comptes-rendus de réunion, guides utilisateur et décisions d'architecture — tous centralisés et maintenus à jour." },
    ],
    outcome: "Backlog structuré, livraisons régulières et prévisibles, équipe alignée sur les priorités, recette systématisée avant chaque MEP.",
    methods: ['Jira', 'Confluence', 'Agile / Scrum', 'User Stories', 'Recette fonctionnelle', 'Budget API'],
  },
  {
    id: 'azgar',
    number: '03',
    company: 'Azgar Promotion',
    subtitle: 'Alternance · Espagne',
    type: "Immobilier · Hôtellerie · 10 mois",
    stats: [
      { icon: <Users className="h-3.5 w-3.5" />, label: "2 dailys / semaine animés" },
      { icon: <Calendar className="h-3.5 w-3.5" />, label: "10 mois de suivi continu" },
      { icon: <Layers className="h-3.5 w-3.5" />, label: "Plateforme dans le budget" },
    ],
    context: "Azgar Promotion est un promoteur immobilier espagnol. En binôme de développement, j'ai conçu et livré une plateforme hôtelière complète (moteur de réservation, gestion des disponibilités, paiement Stripe, interface admin). Un contexte multiculturel avec un client à budget contraint.",
    situation: "Deux développeurs, un client espagnol, un budget serré, et une plateforme à livrer de zéro. Pas de chef de projet désigné — je me suis positionnée naturellement pour structurer le projet et gérer la relation client.",
    actions: [
      { title: 'Spécifications fonctionnelles', detail: "Analyse du besoin client, rédaction des specs fonctionnelles et techniques, recommandations UX pour améliorer l'expérience de réservation." },
      { title: 'Animation des dailys', detail: "Deux dailys par semaine pendant 10 mois : ordre du jour, blockers, avancement, décisions. Format court, efficace, documenté dans Trello." },
      { title: 'Trello & planning', detail: "Découpage du projet en tâches, priorisation, suivi de l'avancement. Chaque carte Trello correspondait à une story avec critères d'acceptation." },
      { title: 'Reporting client', detail: "Reporting hebdomadaire d'avancement envoyé au client, démos des livrables avant chaque mise en ligne, documentation des décisions prises." },
      { title: 'Budget hébergement', detail: "Comparatif OVH vs Infomaniak vs AWS selon les contraintes du client. Calcul des frais Stripe (1,4% + 25 cts/transaction) intégrés au modèle économique." },
      { title: 'Stratégie de test', detail: "Tests fonctionnels et de charge avant mise en ligne. Suivi des corrections jusqu'à validation côté client. Zéro bug critique en production." },
    ],
    outcome: "Plateforme livrée dans les délais, dans le budget client, zéro bug critique. Client satisfait, démo de livraison réussie.",
    methods: ['Trello', 'Reporting client', 'Spécifications fonctionnelles', 'Budget hébergement', 'Animation dailys', 'Tests fonctionnels'],
  },
]

export function CaseStudies() {
  return (
    <section id="cases" className="py-24 md:py-32" style={{ background: 'var(--color-surface)' }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex items-end justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-display text-5xl font-black select-none" style={{ color: 'var(--color-surface-2)' }}>03</span>
              <div>
                <p className="section-label">Cas pratiques</p>
                <div className="mt-1.5 h-[2px] w-10" style={{ background: 'var(--color-accent)' }} />
              </div>
            </div>
            <h2 className="font-display text-4xl font-bold italic leading-tight tracking-tight md:text-5xl">
              La gestion de projet,<br />en situation réelle.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>
              Trois projets concrets, avec leurs contraintes, leurs décisions et leurs résultats.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {cases.map((c, index) => (
            <motion.article
              key={c.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="overflow-hidden rounded bg-white"
              style={{ border: '1px solid var(--color-border)' }}
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b px-7 py-5 md:px-10" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="font-display text-5xl font-black" style={{ color: 'var(--color-surface-2)' }}>{c.number}</span>
                  <div>
                    <h3 className="font-display text-3xl font-black">{c.company}</h3>
                    <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{c.subtitle}</p>
                  </div>
                  <span className="rounded px-3 py-1 text-xs font-bold" style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)', border: '1px solid #f0cece' }}>
                    {c.type}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {c.stats.map((stat) => (
                    <div key={stat.label} className="flex items-center gap-2 rounded px-3 py-2 text-xs font-semibold" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                      <span style={{ color: 'var(--color-accent)' }}>{stat.icon}</span>
                      {stat.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Body */}
              <div className="p-7 md:p-10">
                <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
                  {/* Context + Situation + Result */}
                  <div className="space-y-4">
                    <div className="rounded p-5" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>Contexte</p>
                      <p className="text-sm leading-6" style={{ color: 'var(--color-text-muted)' }}>{c.context}</p>
                    </div>
                    <div className="rounded p-5" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>La situation</p>
                      <p className="text-sm leading-6" style={{ color: 'var(--color-text-muted)' }}>{c.situation}</p>
                    </div>
                    <div className="rounded p-5" style={{ background: 'var(--color-accent-light)', border: '1px solid #f0cece' }}>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>Résultat</p>
                      <p className="text-sm font-semibold leading-6" style={{ color: 'var(--color-accent)' }}>{c.outcome}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div>
                    <p className="mb-5 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>Ce que j&apos;ai mis en place</p>
                    <div className="space-y-3">
                      {c.actions.map((action) => (
                        <div key={action.title} className="flex gap-3">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--color-accent)' }} />
                          <div>
                            <p className="text-sm font-black">{action.title}</p>
                            <p className="mt-0.5 text-xs leading-5" style={{ color: 'var(--color-text-muted)' }}>{action.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t pt-5" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Méthodes & outils</p>
                  <div className="flex flex-wrap gap-2">
                    {c.methods.map((m) => (
                      <span key={m} className="rounded px-3 py-1.5 text-[11px] font-semibold" style={{ border: '1px solid var(--color-border)', background: '#fff' }}>{m}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
