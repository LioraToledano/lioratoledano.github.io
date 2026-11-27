import { motion } from 'framer-motion'
import { CheckCircle, Users, Calendar, Layers } from 'lucide-react'

const cases = [
  {
    id: 'dynamicspace',
    number: '01',
    company: 'DynamicSpace',
    subtitle: "Projet de fin d'études · Epitech",
    type: "B2B SaaS · Réalité Augmentée · 18 mois",
    color: '#e98b9b',
    tone: '#c05a6f',
    stats: [
      { icon: <Users className="h-4 w-4" />, label: "8 développeurs managés" },
      { icon: <Calendar className="h-4 w-4" />, label: "18 mois de pilotage" },
      { icon: <Layers className="h-4 w-4" />, label: "Pitch validé par des professionnels" },
    ],
    context: "DynamicSpace est un logiciel B2B pour les enseignes d'ameublement : permettre à leurs clients de visualiser un meuble du catalogue chez eux en réalité augmentée, sans développement spécifique. Projet libre de 18 mois, j'en suis la cheffe de projet dès le premier jour.",
    situation: "Équipe de 8 développeurs, sujet innovant, contraintes académiques strictes (jalons, rendus, évaluations), zéro financement externe. Le projet devait être livrable et pitché devant des professionnels de l'industrie.",
    actions: [
      { title: 'Cadrage initial', detail: "Cahier des charges, spécifications fonctionnelles et techniques, normes de développement, stratégie de tests — avant la première ligne de code." },
      { title: 'WBS + PBS', detail: "Découpage exhaustif du périmètre sur 18 mois : Work Breakdown Structure et Product Breakdown Structure pour ne rien oublier et planifier avec précision." },
      { title: "Management d'équipe", detail: "Dailys, réunions de suivi hebdomadaires, arbitrages en cas de blocage. Chaque développeur avait une vision claire de ses tâches et de leur priorité dans Jira." },
      { title: 'Registre des risques', detail: "Identification des risques projet (technique, humain, financier, calendaire), avec probabilité, impact et plan de mitigation documentés sur Confluence." },
      { title: 'Budget & hébergement', detail: "Comparatif technique et financier de 3 solutions (VPS, PaaS, AWS Lightsail), réserve de contingence de 15%, arbitrage feature/coût à chaque sprint review." },
      { title: 'Étude de marché & pitch', detail: "Analyse de faisabilité, étude de marché sectorielle, pitch de lancement voté et validé par des professionnels de l'industrie ameublement et tech." },
      { title: 'Tableau de bord', detail: "Suivi en temps réel sur Confluence : avancement par sprint, jalons académiques, deadlines, blockers — pour garder la direction informée à tout moment." },
    ],
    outcome: "Projet livrable, pitch validé, équipe de 8 développeurs coordonnée sur 18 mois sans dépassement de jalons académiques.",
    methods: ['Scrum Master', 'Jira', 'Confluence', 'WBS / PBS', 'Registre des risques', 'Gestion budgétaire', "Étude de marché", 'Cahier des charges'],
  },
  {
    id: 'cashnow',
    number: '02',
    company: 'CashNow',
    subtitle: 'Alternance · Boulogne-Billancourt',
    type: "SaaS · Fintech · Start-up · 2 ans",
    color: '#b6a2d9',
    tone: '#7d62bd',
    stats: [
      { icon: <Users className="h-4 w-4" />, label: "Backlog Jira géré au quotidien" },
      { icon: <Calendar className="h-4 w-4" />, label: "Sprints de 2 semaines" },
      { icon: <Layers className="h-4 w-4" />, label: "MEP coordinées en recette" },
    ],
    context: "CashNow est une plateforme SaaS de recouvrement de créances. Dans cet environnement Agile à fort rythme, j'ai tenu un double rôle : développeuse full-stack ET coordinatrice projet, avec une responsabilité croissante sur le backlog, les cérémonies et la recette.",
    situation: "Une start-up en croissance, des besoins clients qui évoluent vite, une équipe tech qui livre toutes les 2 semaines. Il fallait prioriser sans perdre de vue les contraintes techniques et les coûts d'infrastructure.",
    actions: [
      { title: 'Backlog Jira', detail: "Structuration en épics, stories et sous-tâches avec estimation en story points. Maintenance du backlog produit en lien avec les besoins clients remontés." },
      { title: 'Priorisation MoSCoW', detail: "Qualification des tickets en Must / Should / Could selon la valeur métier et les contraintes techniques — pour des sprints équilibrés et réalistes." },
      { title: 'Cérémonies Agile', detail: "Animation des dailys, sprint planning, rétrospectives et démos bi-mensuelles. Je facilitais les discussions et documentais les décisions." },
      { title: 'Rédaction des tickets', detail: "Chaque fonctionnalité formalisée en user story claire : contexte, critères d'acceptation, dépendances, estimation — avant assignation au développeur." },
      { title: 'Recette & tests', detail: "Rédaction des fiches de test fonctionnelles, coordination de la validation métier avant chaque mise en production. Zéro MEP sans recette validée." },
      { title: 'Budget API', detail: "Audit des appels API externes coût/fonctionnalité. Alerte à l'équipe sur les fonctionnalités à fort impact budgétaire. Priorisation intégrant le coût infrastructure." },
      { title: 'Documentation Confluence', detail: "Spécifications techniques, comptes-rendus de réunion, guides utilisateur et décisions d'architecture — tous centralisés et maintenus à jour." },
    ],
    outcome: "Backlog structuré, livraisons régulières et prévisibles, équipe alignée sur les priorités, recette systématisée avant chaque MEP.",
    methods: ['Jira', 'Confluence', 'Agile / Scrum', 'User Stories', 'Recette fonctionnelle', 'Budget API', 'Documentation technique'],
  },
  {
    id: 'azgar',
    number: '03',
    company: 'Azgar Promotion',
    subtitle: 'Alternance · Espagne',
    type: "Immobilier · Hôtellerie · 10 mois",
    color: '#f1b095',
    tone: '#c0663a',
    stats: [
      { icon: <Users className="h-4 w-4" />, label: "2 dailys / semaine animés" },
      { icon: <Calendar className="h-4 w-4" />, label: "10 mois de suivi continu" },
      { icon: <Layers className="h-4 w-4" />, label: "Plateforme livrée dans le budget" },
    ],
    context: "Azgar Promotion est un promoteur immobilier espagnol. En binôme de développement, j'ai conçu et livré une plateforme hôtelière complète (moteur de réservation, gestion des disponibilités, paiement Stripe, interface admin). Un contexte multiculturel avec un client à budget contraint.",
    situation: "Deux développeurs, un client espagnol, un budget serré, et une plateforme à livrer de zéro. Pas de chef de projet désigné — je me suis positionnée naturellement pour structurer le projet et gérer la relation client.",
    actions: [
      { title: 'Spécifications fonctionnelles', detail: "Analyse du besoin client, rédaction des specs fonctionnelles et techniques, recommandations UX pour améliorer l'expérience de réservation." },
      { title: 'Animation des dailys', detail: "Deux dailys par semaine pendant 10 mois : ordre du jour, blockers, avancement, décisions. Format court, efficace, documenté dans Trello." },
      { title: 'Trello & planning', detail: "Découpage du projet en tâches, priorisation, suivi de l'avancement. Chaque carte Trello correspondait à une story avec critères d'acceptation clairs." },
      { title: 'Reporting client', detail: "Reporting hebdomadaire d'avancement envoyé au client, démos des livrables avant chaque mise en ligne, documentation des décisions prises." },
      { title: 'Budget hébergement', detail: "Comparatif OVH vs Infomaniak vs AWS selon les contraintes du client. Calcul des frais Stripe (1,4% + 25 cts/transaction) intégrés au modèle économique." },
      { title: 'Stratégie de test', detail: "Tests fonctionnels et tests de charge avant mise en ligne. Suivi des corrections jusqu'à validation côté client. Zéro bug critique en production." },
    ],
    outcome: "Plateforme livrée dans les délais, dans le budget client, zéro bug critique. Client satisfait, démo de livraison réussie.",
    methods: ['Trello', 'Reporting client', 'Spécifications fonctionnelles', 'Budget hébergement', 'Animation de dailys', 'Tests fonctionnels', 'Stripe'],
  },
]

export function CaseStudies() {
  return (
    <section id="cases" className="relative bg-[#fffaf7] py-24 md:py-32">
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex items-end justify-between gap-8">
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-[.2em] text-[#e27e43]">03 / CAS PRATIQUES</p>
            <h2 className="font-display max-w-4xl text-4xl font-black leading-[.95] tracking-[-.045em] md:text-6xl">
              La gestion de projet,<br />en situation réelle.
            </h2>
          </div>
          <span className="hidden text-sm font-semibold md:block" style={{ color: 'var(--color-text-muted)' }}>scroll ↘</span>
        </div>

        <p className="mt-6 max-w-2xl text-base leading-7" style={{ color: 'var(--color-text-muted)' }}>
          Pas de théorie. Trois projets concrets, avec leurs contraintes, leurs décisions et leurs résultats. Ce que j&apos;ai géré, comment je l&apos;ai géré, et ce que ça a produit.
        </p>

        <div className="mt-16 space-y-10">
          {cases.map((c, index) => (
            <motion.article
              key={c.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
              className="overflow-hidden rounded-[2.5rem] border bg-white shadow-[0_20px_60px_rgba(68,55,68,.07)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {/* En-tête colorée */}
              <div className="relative overflow-hidden px-7 py-8 md:px-10 md:py-10" style={{ background: `linear-gradient(135deg, ${c.color}22 0%, ${c.color}08 100%)` }}>
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full" style={{ background: c.color, opacity: 0.1 }} />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl font-black" style={{ color: c.color }}>{c.number}</span>
                      <div>
                        <h3 className="text-3xl font-black">{c.company}</h3>
                        <p className="text-sm font-semibold" style={{ color: 'var(--color-text-muted)' }}>{c.subtitle}</p>
                      </div>
                    </div>
                    <span className="mt-3 inline-block rounded-full px-3 py-1 text-[11px] font-bold" style={{ color: c.tone, background: `${c.color}20` }}>{c.type}</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {c.stats.map((stat) => (
                      <div key={stat.label} className="flex items-center gap-2 rounded-2xl border bg-white/80 px-4 py-2.5 text-xs font-semibold" style={{ borderColor: 'var(--color-border)', color: c.tone }}>
                        {stat.icon}
                        {stat.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Corps */}
              <div className="p-7 md:p-10">
                <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
                  {/* Contexte + situation */}
                  <div>
                    <div className="rounded-2xl border p-5" style={{ borderColor: 'var(--color-border)' }}>
                      <p className="mb-2 text-[10px] font-black uppercase tracking-[.18em]" style={{ color: c.color }}>Contexte</p>
                      <p className="text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>{c.context}</p>
                    </div>
                    <div className="mt-4 rounded-2xl border p-5" style={{ borderColor: 'var(--color-border)' }}>
                      <p className="mb-2 text-[10px] font-black uppercase tracking-[.18em]" style={{ color: c.color }}>La situation</p>
                      <p className="text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>{c.situation}</p>
                    </div>
                    <div className="mt-4 rounded-2xl p-5" style={{ background: `${c.color}12` }}>
                      <p className="mb-2 text-[10px] font-black uppercase tracking-[.18em]" style={{ color: c.tone }}>Résultat</p>
                      <p className="text-sm font-semibold leading-7" style={{ color: c.tone }}>{c.outcome}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div>
                    <p className="mb-5 text-[10px] font-black uppercase tracking-[.18em]" style={{ color: c.color }}>Ce que j&apos;ai mis en place</p>
                    <div className="space-y-3">
                      {c.actions.map((action) => (
                        <div key={action.title} className="flex gap-3">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: c.color }} />
                          <div>
                            <p className="text-sm font-black">{action.title}</p>
                            <p className="mt-0.5 text-xs leading-5" style={{ color: 'var(--color-text-muted)' }}>{action.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Méthodes */}
                <div className="mt-7 border-t pt-5" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="mb-3 text-[10px] font-black uppercase tracking-[.18em]" style={{ color: 'var(--color-text-muted)' }}>Méthodes & outils utilisés</p>
                  <div className="flex flex-wrap gap-2">
                    {c.methods.map((m) => (
                      <span key={m} className="rounded-full border bg-white px-3 py-1.5 text-[11px] font-semibold" style={{ borderColor: 'var(--color-border)' }}>{m}</span>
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
