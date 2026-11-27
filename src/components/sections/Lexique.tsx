import { motion } from 'framer-motion'

const terms = [
  {
    id: 'backlog',
    number: '01',
    term: 'Backlog',
    definition: "Plus qu'une liste de tâches — c'est la mémoire organisée du produit. Je le structure en épopées, stories et sous-tâches, avec des niveaux de priorité clairs pour que chaque sprint parte sur une vision partagée.",
    exemple: "Chez CashNow : backlog de +200 tickets maintenus en continu, avec estimation et priorisation à chaque sprint planning.",
  },
  {
    id: 'sprint',
    number: '02',
    term: 'Sprint',
    definition: "Un horizon court, un objectif précis. Je planifie, je suis, et j'ajuste. Deux semaines pour transformer un besoin flou en fonctionnalité livrable — avec une équipe alignée dès le premier jour du sprint.",
    exemple: "Chez CashNow : sprints de 2 semaines avec sprint goal défini collectivement et capacité de l'équipe calculée en story points.",
  },
  {
    id: 'recette',
    number: '03',
    term: 'Recette',
    definition: "Le moment où on vérifie que ce qui a été développé répond bien au besoin exprimé. Je rédige les fiches de test, je coordonne les validations métier, et je gère les allers-retours jusqu'à la livraison. Aucune MEP sans recette validée.",
    exemple: "Chez CashNow : fiches de test fonctionnelles rédigées avant chaque mise en production. Zéro bug critique découvert en prod.",
  },
  {
    id: 'moscow',
    number: '04',
    term: 'MoSCoW',
    definition: "Ma méthode de priorisation préférée. Must have, Should have, Could have, Won't have — quatre niveaux pour trancher sans hésiter et aligner l'équipe sur ce qui compte vraiment dans le sprint en cours.",
    exemple: "Chez CashNow : qualification systématique des tickets entrants avant assignation. Réduction du débat en sprint planning.",
  },
  {
    id: 'jalon',
    number: '05',
    term: 'Jalon',
    definition: "Les points de non-retour du projet. Je les planifie en amont, je les tiens à jour, et je les communique régulièrement. Un jalon manqué, c'est un signal d'alarme — pas une surprise.",
    exemple: "DynamicSpace : 8 jalons académiques sur 18 mois, tous tenus dans les délais. Suivi hebdomadaire sur tableau de bord Confluence.",
  },
  {
    id: 'userstory',
    number: '06',
    term: 'User Story',
    definition: '"En tant que [rôle], je veux [action] afin de [bénéfice]." Un format simple qui force à penser besoin avant technologie. Je les rédige, je les valide avec le métier, et je les décompose en tâches techniques.',
    exemple: "Chez Azgar : toutes les fonctionnalités du moteur de réservation rédigées en user stories avant développement.",
  },
  {
    id: 'wbs',
    number: '07',
    term: 'WBS / PBS',
    definition: "Le découpage exhaustif du projet. Le WBS structure le travail, le PBS structure les livrables. Ensemble, ils m'ont permis de planifier 18 mois de DynamicSpace sans perdre le fil.",
    exemple: "DynamicSpace : WBS et PBS construits en phase de cadrage. Base de référence pour tout le plan de projet et l'attribution des tâches.",
  },
  {
    id: 'risque',
    number: '08',
    term: 'Risque',
    definition: "Ce qu'on ne veut pas voir arriver, mais qu'on prépare quand même. Je maintiens un registre de risques avec probabilité, impact et plan de mitigation pour chaque risque identifié. Anticiper, c'est gérer.",
    exemple: "DynamicSpace : registre de 12 risques identifiés (technique, humain, financier, calendaire). Mis à jour à chaque sprint review.",
  },
  {
    id: 'daily',
    number: '09',
    term: 'Daily Stand-up',
    definition: "15 minutes debout, pas plus. J'anime, je note, je déblocke. L'objectif : maintenir le flux de l'équipe sans réunion inutile. Ce qui a été fait, ce qui va être fait, ce qui bloque.",
    exemple: "Azgar : 2 dailys par semaine animés pendant 10 mois. CashNow : daily quotidien avec note de suivi dans Confluence.",
  },
  {
    id: 'retro',
    number: '10',
    term: 'Rétrospective',
    definition: "Le moment d'honnêteté collective. Ce qui a marché, ce qui n'a pas marché, ce qu'on change pour le prochain sprint. J'y vois un levier de progrès, pas un exercice de style.",
    exemple: "Chez CashNow : rétros bi-mensuelles avec actions concrètes trackées dans Jira. Amélioration continue de la vélocité sprint après sprint.",
  },
  {
    id: 'cadrage',
    number: '11',
    term: 'Cadrage',
    definition: "Le moment fondateur du projet. Définir le périmètre, les parties prenantes, les contraintes et les objectifs avant de toucher au premier ticket. Sans cadrage solide, on construit sur du sable.",
    exemple: "DynamicSpace : phase de cadrage de 3 semaines — cahier des charges, budget, risques, planning — avant la première story dans Jira.",
  },
  {
    id: 'confluence',
    number: '12',
    term: 'Confluence',
    definition: "Mon espace de documentation vivante. Je l'utilise pour centraliser les specs, les comptes-rendus, les décisions d'architecture et les guides utilisateur — pas comme une décharge, mais comme un outil de pilotage collectif.",
    exemple: "DynamicSpace + CashNow : documentation maintenue à jour en temps réel. Tableau de bord d'avancement visible par toute l'équipe.",
  },
]

export function Lexique() {
  return (
    <section id="lexique" className="py-24 md:py-32" style={{ background: 'var(--color-bg)' }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">

        <div className="mb-14">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-display text-5xl font-black select-none" style={{ color: 'var(--color-surface-2)' }}>05</span>
            <div>
              <p className="section-label">Lexique PM</p>
              <div className="mt-1.5 h-[2px] w-10" style={{ background: 'var(--color-accent)' }} />
            </div>
          </div>
          <h2 className="font-display text-4xl font-bold italic leading-tight tracking-tight md:text-5xl">
            Les mots du métier,<br />à ma façon.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>
            Les termes de la gestion de projet, définis comme je les vis au quotidien — avec les exemples concrets qui les ancrent dans la réalité.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {terms.map((term, index) => (
            <motion.div
              key={term.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
              className="rounded p-6 md:p-7"
              style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-s)' }}
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span className="font-display text-3xl font-black" style={{ color: 'var(--color-surface-3)' }}>{term.number}</span>
                  <h3 className="mt-0.5 text-xl font-black">{term.term}</h3>
                </div>
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: 'var(--color-accent)' }} />
              </div>

              <p className="text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>
                {term.definition}
              </p>

              <div className="mt-4 rounded p-3" style={{ background: 'var(--color-accent-light)', border: '1px solid rgba(199,64,64,0.2)' }}>
                <p className="text-[11px] leading-5" style={{ color: 'var(--color-text-muted)' }}>
                  <span className="font-bold" style={{ color: 'var(--color-accent)' }}>Ex. concret : </span>
                  {term.exemple}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <p className="font-display text-[clamp(2.5rem,7vw,7rem)] font-black italic leading-[.85] tracking-tight">
            Méthode.{' '}
            <span style={{ color: 'var(--color-accent)' }}>Clarté.</span>
            {' '}Résultat.
          </p>
          <div className="mx-auto mt-6 h-[3px] w-16" style={{ background: 'var(--color-accent)' }} />
        </motion.div>
      </div>
    </section>
  )
}
