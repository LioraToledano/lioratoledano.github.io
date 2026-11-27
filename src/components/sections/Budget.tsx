import { motion } from 'framer-motion'
import { TrendingUp, AlertTriangle, CheckCircle, Euro } from 'lucide-react'

const budgetStories = [
  {
    id: 'dynamicspace',
    number: '01',
    project: 'DynamicSpace',
    context: "18 mois · Équipe de 8 · Projet académique B2B SaaS",
    color: '#e98b9b',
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
        detail: "Analyse comparative de 3 solutions d'hébergement selon les critères techniques ET financiers. Résultat : VPS Hetzner retenu pour le meilleur rapport performance/coût dans notre enveloppe. Décision documentée sur Confluence.",
      },
      {
        icon: <AlertTriangle className="h-4 w-4" />,
        title: 'Réserve de contingence de 15%',
        detail: "Intégrée au plan financier dès le début. Pas une idée de dernière minute — une discipline. Sur 18 mois, les imprévus arrivent. Les avoir financièrement anticipés change tout.",
      },
      {
        icon: <CheckCircle className="h-4 w-4" />,
        title: 'Arbitrage feature / coût à chaque sprint review',
        detail: "À chaque fin de sprint, les nouvelles fonctionnalités proposées étaient évaluées non seulement pour leur valeur métier, mais aussi pour leur impact sur le budget infrastructure.",
      },
    ],
    result: "Livraison dans l'enveloppe budgétaire initiale. Aucun dépassement non anticipé sur 18 mois.",
    resultColor: '#b9d8c4',
  },
  {
    id: 'cashnow',
    number: '02',
    project: 'CashNow',
    context: "SaaS Fintech · Alternance 2 ans",
    color: '#b6a2d9',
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
    resultColor: '#a8cce2',
  },
  {
    id: 'azgar',
    number: '03',
    project: 'Azgar Promotion',
    context: "Hôtellerie · Budget client contraint · 10 mois",
    color: '#f1b095',
    challenge: "Un client à budget serré, une plateforme complète à livrer (réservation + paiement), et des frais de transaction qui peuvent impacter la rentabilité du client.",
    decisions: [
      {
        icon: <Euro className="h-4 w-4" />,
        title: 'Comparatif hébergement : OVH vs Infomaniak vs AWS',
        detail: "Analyse des 3 solutions selon les besoins techniques (trafic estimé, stockage, bande passante) et les contraintes budgétaires du client. Présentation d'un comparatif clair avec recommandation chiffrée.",
      },
      {
        icon: <TrendingUp className="h-4 w-4" />,
        title: 'Modélisation des frais Stripe dans le modèle éco',
        detail: "Calcul des frais Stripe (1,4% + 25 cts/transaction en Europe) intégrés au modèle économique du client. Le client savait combien lui coûtait chaque réservation avant de lancer la plateforme.",
      },
      {
        icon: <AlertTriangle className="h-4 w-4" />,
        title: '3 scénarios budget-délai présentés au client',
        detail: "Pas uniquement 'voici le devis'. Mais 'voici 3 options selon votre budget : version essentielle, version standard, version complète'. Le client a choisi en connaissance de cause.",
      },
      {
        icon: <CheckCircle className="h-4 w-4" />,
        title: 'Suivi budgétaire hebdomadaire',
        detail: "Chaque semaine, le budget dépensé était comparé à l'estimé. Les écarts étaient expliqués et les ajustements proposés proactivement — pas en fin de projet.",
      },
    ],
    result: "Plateforme livrée (réservation + paiement Stripe) dans l'enveloppe budgétaire client. Pas de surprise sur la facture finale.",
    resultColor: '#b8d7c3',
  },
]

export function Budget() {
  return (
    <section id="budget" className="relative overflow-hidden py-24 md:py-32" style={{ background: '#1e1b22' }}>
      <div className="absolute -right-32 top-0 h-[500px] w-[500px] rounded-full bg-[#e98b9b]/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-20 bottom-20 h-[400px] w-[400px] rounded-full bg-[#b6a2d9]/10 blur-3xl" aria-hidden="true" />
      <div className="absolute left-[40%] top-[30%] h-64 w-64 rounded-full bg-[#f1b095]/8 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="mb-4 text-xs font-black uppercase tracking-[.2em] text-[#f1b095]">04 / BUDGET</p>
          <h2 className="font-display max-w-5xl text-5xl font-black leading-[.9] tracking-[-.05em] text-white md:text-7xl lg:text-8xl">
            Budget.
            <br />
            <span style={{ color: '#f1b095' }}>Parce qu&apos;un projet</span>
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
          className="mt-8 max-w-2xl text-base leading-7 text-white/60"
        >
          Trop souvent, la gestion budgétaire est reléguée à la comptabilité. Dans mes projets, elle a été un outil de pilotage à part entière : pour décider, arbitrer, alerter et livrer dans l&apos;enveloppe. Ce n&apos;est pas un détail — c&apos;est ce qui différencie un PM junior d&apos;un PM qui apporte de la valeur.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-14 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-sm md:p-10"
        >
          <p className="text-2xl font-black leading-tight text-white md:text-4xl">
            &ldquo;Je parle budget, risques et ROI —{' '}
            <span style={{ color: '#f1b095' }}>pas seulement tickets et sprints.</span>&rdquo;
          </p>
          <p className="mt-4 text-sm text-white/50">Une compétence acquise sur 3 projets avec des contraintes budgétaires réelles.</p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {budgetStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <div className="p-6 pb-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-5xl font-black" style={{ color: story.color, opacity: 0.4 }}>{story.number}</span>
                    <h3 className="mt-1 text-2xl font-black text-white">{story.project}</h3>
                    <p className="mt-1 text-xs text-white/40">{story.context}</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${story.color}20` }}>
                    <Euro className="h-5 w-5" style={{ color: story.color }} />
                  </div>
                </div>
                <div className="mt-4 rounded-xl p-3" style={{ background: `${story.color}12` }}>
                  <p className="text-xs leading-5 text-white/70"><span className="font-bold" style={{ color: story.color }}>Enjeu : </span>{story.challenge}</p>
                </div>
              </div>

              <div className="flex-1 space-y-4 p-6">
                {story.decisions.map((decision) => (
                  <div key={decision.title} className="flex gap-3">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ background: `${story.color}20`, color: story.color }}>
                      {decision.icon}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{decision.title}</p>
                      <p className="mt-1 text-xs leading-5 text-white/50">{decision.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="m-4 mt-0 rounded-2xl p-4" style={{ background: `${story.resultColor}15` }}>
                <div className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: story.resultColor }} />
                  <p className="text-xs font-semibold leading-5" style={{ color: story.resultColor }}>{story.result}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid gap-4 sm:grid-cols-3"
        >
          {[
            { number: '3', label: 'projets avec contraintes budgétaires réelles', color: '#e98b9b' },
            { number: '0', label: 'dépassement non anticipé sur 18 mois de DynamicSpace', color: '#b6a2d9' },
            { number: '100%', label: "des livraisons dans l'enveloppe budgétaire définie", color: '#f1b095' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
              <p className="text-5xl font-black" style={{ color: stat.color }}>{stat.number}</p>
              <p className="mt-2 text-xs leading-5 text-white/50">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
