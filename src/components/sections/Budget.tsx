import { motion } from 'framer-motion'
import { TrendingUp, AlertTriangle, CheckCircle, Euro } from 'lucide-react'
import { type ReactNode } from 'react'

interface Decision {
  icon: ReactNode
  title: string
  detail: string
}

interface BudgetStory {
  id: string
  number: string
  project: string
  context: string
  challenge: string
  decisions: Decision[]
  result: string
}

const budgetStories: BudgetStory[] = [
  {
    id: 'dynamicspace',
    number: '01',
    project: 'DynamicSpace',
    context: "18 mois · Équipe de 8 · Projet académique B2B SaaS",
    challenge: "Un projet ambitieux sur 18 mois, sans financement externe — il fallait prévoir, planifier et ne pas dériver.",
    decisions: [
      {
        icon: <Euro className="h-4 w-4" />,
        title: 'Budget prévisionnel en phase de cadrage',
        detail: "Avant la première ligne de code : budget établi ligne par ligne. Hébergement, outils, licences, coûts de déploiement. Le budget faisait partie du cahier des charges, pas d'une réflexion en cours de route.",
      },
      {
        icon: <TrendingUp className="h-4 w-4" />,
        title: 'Comparatif hébergement : VPS vs PaaS vs AWS',
        detail: "Analyse comparative de 3 solutions d'hébergement selon les critères techniques ET financiers. Résultat : VPS Hetzner retenu pour le meilleur rapport performance/coût. Décision documentée sur Confluence.",
      },
      {
        icon: <AlertTriangle className="h-4 w-4" />,
        title: 'Réserve de contingence de 15%',
        detail: "Intégrée au plan financier dès le début. Pas une idée de dernière minute — une discipline. Sur 18 mois, les imprévus arrivent.",
      },
      {
        icon: <CheckCircle className="h-4 w-4" />,
        title: 'Arbitrage feature / coût à chaque sprint review',
        detail: "À chaque fin de sprint, les nouvelles fonctionnalités proposées étaient évaluées non seulement pour leur valeur métier, mais aussi pour leur impact sur le budget infrastructure.",
      },
    ],
    result: "Livraison dans l'enveloppe budgétaire initiale. Aucun dépassement non anticipé sur 18 mois.",
  },
  {
    id: 'cashnow',
    number: '02',
    project: 'CashNow',
    context: "SaaS Fintech · Alternance 2 ans",
    challenge: "Les API externes facturent à l'appel. Certaines fonctionnalités peuvent générer des coûts variables et imprévisibles si personne ne les surveille.",
    decisions: [
      {
        icon: <Euro className="h-4 w-4" />,
        title: "Audit coût / fonctionnalité sur les API externes",
        detail: "Pour chaque fonctionnalité utilisant une API externe, estimation du coût mensuel projeté selon le volume d'utilisation attendu. Inclus dans les specs avant développement.",
      },
      {
        icon: <TrendingUp className="h-4 w-4" />,
        title: 'Contraintes budgétaires dans les spécifications',
        detail: "Les specs techniques incluaient systématiquement le coût estimé par appel API et le seuil d'alerte. Le développeur savait, dès la lecture du ticket, si sa feature avait un impact budgétaire.",
      },
      {
        icon: <AlertTriangle className="h-4 w-4" />,
        title: 'Alertes équipe sur les dépassements de quota',
        detail: "Mise en place d'alertes et de seuils de vigilance sur les API critiques. Quand un quota approchait, l'équipe était informée avant le problème — pas après la facture.",
      },
      {
        icon: <CheckCircle className="h-4 w-4" />,
        title: 'Priorisation intégrant le ROI infrastructure',
        detail: "Certaines features, même demandées par les clients, ont été déprioritisées parce que leur coût API dépassait la valeur générée. Un arbitrage assumé, expliqué et documenté.",
      },
    ],
    result: "L'équipe tech a intégré la dimension coût dans ses décisions techniques. Le budget API est devenu un critère de priorisation à part entière.",
  },
  {
    id: 'azgar',
    number: '03',
    project: 'Azgar Promotion',
    context: "Hôtellerie · Budget client contraint · 10 mois",
    challenge: "Un client à budget serré, une plateforme complète à livrer, et des frais de transaction qui peuvent impacter la rentabilité du client.",
    decisions: [
      {
        icon: <Euro className="h-4 w-4" />,
        title: 'Comparatif hébergement : OVH vs Infomaniak vs AWS',
        detail: "Analyse des 3 solutions selon les besoins techniques et les contraintes budgétaires du client. Présentation d'un comparatif clair avec recommandation chiffrée.",
      },
      {
        icon: <TrendingUp className="h-4 w-4" />,
        title: 'Modélisation des frais Stripe dans le modèle éco',
        detail: "Calcul des frais Stripe (1,4% + 25 cts/transaction en Europe) intégrés au modèle économique du client. Le client savait combien lui coûtait chaque réservation avant de lancer.",
      },
      {
        icon: <AlertTriangle className="h-4 w-4" />,
        title: '3 scénarios budget-délai présentés au client',
        detail: "Pas uniquement 'voici le devis'. Mais 'voici 3 options selon votre budget : version essentielle, standard, complète'. Le client a choisi en connaissance de cause.",
      },
      {
        icon: <CheckCircle className="h-4 w-4" />,
        title: 'Suivi budgétaire hebdomadaire',
        detail: "Chaque semaine, le budget dépensé était comparé à l'estimé. Les écarts étaient expliqués et les ajustements proposés proactivement — pas en fin de projet.",
      },
    ],
    result: "Plateforme livrée dans l'enveloppe budgétaire client. Pas de surprise sur la facture finale.",
  },
]

export function Budget() {
  return (
    <section id="budget" className="py-24 md:py-32" style={{ background: 'var(--color-bg)' }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="mb-5 text-xs font-bold uppercase tracking-[.2em]" style={{ color: 'var(--color-accent)' }}>04 / Budget</p>
          <h2 className="font-display text-5xl font-black italic leading-[.9] text-white md:text-7xl lg:text-8xl">
            Budget.
            <br />
            <span style={{ color: 'var(--color-accent)' }}>Parce qu&apos;un projet</span>
            <br />
            sans chiffres n&apos;est
            <br />
            qu&apos;une intention.
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 max-w-2xl text-sm leading-7"
          style={{ color: 'rgba(255,255,255,0.5)' }}
        >
          Trop souvent, la gestion budgétaire est reléguée à la comptabilité. Dans mes projets, elle a été un outil de pilotage à part entière : pour décider, arbitrer, alerter et livrer dans l&apos;enveloppe.
        </motion.p>

        {/* Quote card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-14 rounded p-8 md:p-10"
          style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}
        >
          <p className="font-display text-2xl font-bold italic text-white md:text-3xl">
            &ldquo;Je parle budget, risques et ROI —{' '}
            <span style={{ color: 'var(--color-accent)' }}>pas seulement tickets et sprints.</span>&rdquo;
          </p>
          <p className="mt-4 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Une compétence acquise sur 3 projets avec des contraintes budgétaires réelles.</p>
        </motion.div>

        {/* Budget cards */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {budgetStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="flex flex-col overflow-hidden rounded"
              style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}
            >
              <div className="p-6 pb-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-display text-5xl font-black" style={{ color: 'var(--color-accent)', opacity: 0.4 }}>{story.number}</span>
                    <h3 className="mt-1 font-display text-2xl font-black text-white">{story.project}</h3>
                    <p className="mt-0.5 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{story.context}</p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded" style={{ background: 'rgba(199,64,64,0.15)' }}>
                    <Euro className="h-4 w-4" style={{ color: 'var(--color-accent)' }} />
                  </div>
                </div>
                <div className="mt-4 rounded p-3" style={{ background: 'rgba(199,64,64,0.08)', border: '1px solid rgba(199,64,64,0.2)' }}>
                  <p className="text-xs leading-5" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    <span className="font-bold" style={{ color: 'var(--color-accent)' }}>Enjeu : </span>
                    {story.challenge}
                  </p>
                </div>
              </div>

              <div className="flex-1 space-y-4 p-6">
                {story.decisions.map((decision) => (
                  <div key={decision.title} className="flex gap-3">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded" style={{ background: 'rgba(199,64,64,0.15)', color: 'var(--color-accent)' }}>
                      {decision.icon}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{decision.title}</p>
                      <p className="mt-1 text-xs leading-5" style={{ color: 'rgba(255,255,255,0.45)' }}>{decision.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="m-4 mt-0 rounded p-4" style={{ background: 'rgba(199,64,64,0.1)', border: '1px solid rgba(199,64,64,0.2)' }}>
                <div className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--color-accent)' }} />
                  <p className="text-xs font-semibold leading-5" style={{ color: 'var(--color-accent)' }}>{story.result}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 grid gap-4 sm:grid-cols-3"
        >
          {[
            { number: '3', label: 'projets avec contraintes budgétaires réelles' },
            { number: '0', label: 'dépassement non anticipé sur 18 mois de DynamicSpace' },
            { number: '100%', label: "des livraisons dans l'enveloppe budgétaire définie" },
          ].map((stat) => (
            <div key={stat.label} className="rounded p-6 text-center" style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}>
              <p className="font-display text-5xl font-black" style={{ color: 'var(--color-accent)' }}>{stat.number}</p>
              <p className="mt-2 text-xs leading-5" style={{ color: 'rgba(255,255,255,0.4)' }}>{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
