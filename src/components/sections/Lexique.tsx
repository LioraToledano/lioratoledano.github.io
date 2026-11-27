import { motion } from 'framer-motion'

const terms = [
  {
    id: 'backlog',
    number: '01',
    term: 'Backlog',
    color: '#e98b9b',
    definition:
      'Plus qu\'une liste de tâches — c\'est la mémoire organisée du produit. Je le structure en épopées, stories et sous-tâches, avec des niveaux de priorité clairs pour que chaque sprint parte sur une vision partagée.',
    exemple: 'Chez CashNow : backlog de +200 tickets maintenus en continu, avec estimation et priorisation à chaque sprint planning.',
  },
  {
    id: 'sprint',
    number: '02',
    term: 'Sprint',
    color: '#b6a2d9',
    definition:
      'Un horizon court, un objectif précis. Je planifie, je suis, et j\'ajuste. Deux semaines pour transformer un besoin flou en fonctionnalité livrable — avec une équipe alignée dès le premier jour du sprint.',
    exemple: "Chez CashNow : sprints de 2 semaines avec sprint goal défini collectivement et capacité de l'équipe calculée en story points.",
  },
  {
    id: 'recette',
    number: '03',
    term: 'Recette',
    color: '#f1b095',
    definition:
      'Le moment où on vérifie que ce qui a été développé répond bien au besoin exprimé. Je rédige les fiches de test, je coordonne les validations métier, et je gère les allers-retours jusqu\'à la livraison. Aucune MEP sans recette validée.',
    exemple: 'Chez CashNow : fiches de test fonctionnelles rédigées avant chaque mise en production. Zéro bug critique découvert en prod.',
  },
  {
    id: 'moscow',
    number: '04',
    term: 'MoSCoW',
    color: '#9dc9ac',
    definition:
      'Ma méthode de priorisation préférée. Must have, Should have, Could have, Won\'t have — quatre niveaux pour trancher sans hésiter et aligner l\'équipe sur ce qui compte vraiment dans le sprint en cours.',
    exemple: 'Chez CashNow : qualification systématique des tickets entrants avant assignation. Réduction du débat en sprint planning de 40%.',
  },
  {
    id: 'jalon',
    number: '05',
    term: 'Jalon',
    color: '#a8cce2',
    definition:
      'Les points de non-retour du projet. Je les planifie en amont, je les tiens à jour, et je les communique régulièrement. Un jalon manqué, c\'est un signal d\'alarme — pas une surprise.',
    exemple: 'DynamicSpace : 8 jalons académiques sur 18 mois, tous tenus dans les délais. Suivi hebdomadaire sur tableau de bord Confluence.',
  },
  {
    id: 'userstory',
    number: '06',
    term: 'User Story',
    color: '#f39a62',
    definition:
      '"En tant que [rôle], je veux [action] afin de [bénéfice]." Un format simple qui force à penser besoin avant technologie. Je les rédige, je les valide avec le métier, et je les décompose en tâches techniques.',
    exemple: 'Chez Azgar : toutes les fonctionnalités du moteur de réservation rédigées en user stories avant développement.',
  },
  {
    id: 'wbs',
    number: '07',
    term: 'WBS / PBS',
    color: '#e98b9b',
    definition:
      'Le découpage exhaustif du projet. Le WBS structure le travail, le PBS structure les livrables. Ensemble, ils m\'ont permis de planifier 18 mois de DynamicSpace sans perdre le fil — ni laisser un livrable de côté.',
    exemple: "DynamicSpace : WBS et PBS construits en phase de cadrage. Base de référence pour tout le plan de projet et l'attribution des tâches.",
  },
  {
    id: 'risque',
    number: '08',
    term: 'Risque',
    color: '#b6a2d9',
    definition:
      'Ce qu\'on ne veut pas voir arriver, mais qu\'on prépare quand même. Je maintiens un registre de risques avec probabilité, impact et plan de mitigation pour chaque risque identifié. Anticiper, c\'est gérer.',
    exemple: 'DynamicSpace : registre de 12 risques identifiés (technique, humain, financier, calendaire). Mis à jour à chaque sprint review.',
  },
  {
    id: 'daily',
    number: '09',
    term: 'Daily Stand-up',
    color: '#f1b095',
    definition:
      '15 minutes debout, pas plus. Qu\'est-ce que j\'ai fait hier ? Qu\'est-ce que je fais aujourd\'hui ? Qu\'est-ce qui me bloque ? J\'anime, je note, je déblocke. L\'objectif : maintenir le flux de l\'équipe sans réunion inutile.',
    exemple: 'Azgar : 2 dailys par semaine animés pendant 10 mois. CashNow : daily quotidien avec note de suivi dans Confluence.',
  },
  {
    id: 'retro',
    number: '10',
    term: 'Rétrospective',
    color: '#9dc9ac',
    definition:
      'Le moment d\'honnêteté collective. Ce qui a marché, ce qui n\'a pas marché, ce qu\'on change pour le prochain sprint. J\'y vois un levier de progrès, pas un exercice de style. Les actions doivent être réalisables et assignées.',
    exemple: 'Chez CashNow : rétros bi-mensuelles avec actions concrètes trackées dans Jira. Amélioration continue de la vélocité sprint après sprint.',
  },
  {
    id: 'cadrage',
    number: '11',
    term: 'Cadrage',
    color: '#a8cce2',
    definition:
      'Le moment fondateur du projet. Définir le périmètre, les parties prenantes, les contraintes et les objectifs avant de toucher au premier ticket. Sans cadrage solide, on construit sur du sable. Je le fais systématiquement.',
    exemple: 'DynamicSpace : phase de cadrage de 3 semaines — cahier des charges, budget, risques, planning — avant la première story dans Jira.',
  },
  {
    id: 'confluence',
    number: '12',
    term: 'Confluence',
    color: '#f39a62',
    definition:
      'Mon espace de documentation vivante. Je l\'utilise pour centraliser les specs, les comptes-rendus, les décisions d\'architecture et les guides utilisateur — pas comme une décharge, mais comme un outil de pilotage collectif.',
    exemple: "DynamicSpace + CashNow : documentation maintenue à jour en temps réel. Tableau de bord d'avancement visible par toute l'équipe.",
  },
]

export function Lexique() {
  return (
    <section id="lexique" className="relative bg-[#fffaf7] py-24 md:py-32">
      <div className="absolute left-0 top-20 h-[300px] w-[300px] rounded-full bg-[#b6a2d9]/10 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-10 right-0 h-[250px] w-[250px] rounded-full bg-[#f1b095]/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex items-end justify-between gap-8">
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-[.2em] text-[#e27e43]">05 / LEXIQUE PM</p>
            <h2 className="font-display max-w-4xl text-4xl font-black leading-[.95] tracking-[-.045em] md:text-6xl">
              Les mots du métier,<br />à ma façon.
            </h2>
          </div>
          <span className="hidden text-sm font-semibold md:block" style={{ color: 'var(--color-text-muted)' }}>scroll ↘</span>
        </div>

        <p className="mt-6 max-w-2xl text-base leading-7" style={{ color: 'var(--color-text-muted)' }}>
          Les termes de la gestion de projet, définis comme je les vis au quotidien — avec les exemples concrets qui les ancrent dans la réalité.
        </p>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {terms.map((term, index) => (
            <motion.div
              key={term.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              whileHover={{ y: -5, rotate: index % 2 ? 0.3 : -0.3 }}
              className="relative overflow-hidden rounded-[1.8rem] border bg-white p-6 shadow-[0_12px_40px_rgba(68,55,68,.05)] md:p-7"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full" style={{ background: term.color, opacity: 0.12 }} />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <span className="text-3xl font-black" style={{ color: term.color, opacity: 0.5 }}>{term.number}</span>
                  <h3 className="mt-1 text-2xl font-black">{term.term}</h3>
                </div>
                <span className="mt-1 h-3 w-3 shrink-0 rounded-full" style={{ background: term.color, boxShadow: `0 0 0 6px ${term.color}20` }} />
              </div>

              <p className="relative mt-4 text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>
                {term.definition}
              </p>

              <div className="relative mt-4 rounded-xl p-3" style={{ background: `${term.color}10` }}>
                <p className="text-[11px] leading-5" style={{ color: 'var(--color-text-muted)' }}>
                  <span className="font-bold" style={{ color: term.color }}>Ex. concret : </span>
                  {term.exemple}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="font-display text-[clamp(2.5rem,7vw,7rem)] font-black leading-[.82] tracking-[-.065em]">
            MÉTHODE.
            <br />
            <span className="text-gradient">CLARTÉ.</span> RÉSULTAT.
          </p>
          <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-[#b6a2d9]" />
        </motion.div>
      </div>
    </section>
  )
}
