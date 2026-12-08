import { motion } from 'framer-motion'
import { SectionHeader } from '../ui/SectionHeader'

const tints = [
  { text: 'var(--color-accent-text)', bar: 'var(--color-accent)', light: 'var(--color-accent-light)' },
  { text: 'var(--color-plum)', bar: 'var(--color-plum)', light: 'var(--color-plum-light)' },
  { text: 'var(--color-orange-text)', bar: 'var(--color-orange)', light: 'var(--color-orange-light)' },
]

const terms = [
  {
    id: 'backlog',
    number: '01',
    term: 'Backlog',
    definition: "Plus qu'une liste de tâches — c'est la mémoire organisée du produit. Je le structure en epics, stories et sous-tâches, avec des niveaux de priorité clairs pour que chaque sprint parte sur une vision partagée.",
    exemple: "Chez CashNow : backlog de plus de 200 tickets maintenus en continu, avec estimation et priorisation à chaque sprint planning.",
  },
  {
    id: 'sprint',
    number: '02',
    term: 'Sprint',
    definition: "Un horizon court, un objectif précis. Je planifie, je suis et j'ajuste. D'une à quatre semaines pour transformer un besoin flou en fonctionnalité livrable, avec une équipe alignée dès le premier jour du sprint.",
    exemple: "Chez CashNow : sprints de 2 semaines. Au début de chaque sprint, on estime, on priorise et on répartit les tickets entre les membres de l'équipe.",
  },
  {
    id: 'recette',
    number: '03',
    term: 'Recette',
    definition: "Le moment où l'on vérifie que ce qui a été développé répond bien au besoin exprimé. Je rédige les fiches de test, je coordonne les validations métier, puis on reteste l'ensemble de l'application pour s'assurer qu'aucune modification n'a provoqué d'effet de bord avant la mise en production. Aucune MEP sans recette validée.",
    exemple: "Chez CashNow : fiches de test fonctionnelles rédigées avant chaque mise en production, et tests sur l'environnement de pré-production à partir de cas d'usage pour repérer les effets de bord avant qu'ils n'arrivent en production.",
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
    exemple: "DynamicSpace : 6 jalons académiques sur 18 mois, tous tenus dans les délais. Suivi hebdomadaire sur tableau de bord Confluence.",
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
    definition: "15 minutes debout, pas plus, avec idéalement 2 minutes de parole maximum par personne. J'anime, je note, je débloque. L'objectif : maintenir le flux de l'équipe sans réunion inutile. Ce qui a été fait, ce qui va être fait, ce qui bloque.",
    exemple: "Azgar : deux dailys par semaine. CashNow et DynamicSpace : un daily chaque jour.",
  },
  {
    id: 'retro',
    number: '10',
    term: 'Rétrospective',
    definition: "Le moment d'honnêteté collective. Ce qui a marché, ce qui n'a pas marché, ce qu'on change pour le prochain sprint. J'y vois un levier de progrès.",
    exemple: "Chez CashNow : une rétrospective à chaque fin de sprint, avec des actions concrètes à mettre en place pour le sprint suivant.",
  },
  {
    id: 'cadrage',
    number: '11',
    term: 'Cadrage',
    definition: "Le moment fondateur du projet. Définir le périmètre, les parties prenantes, les contraintes et les objectifs avant de toucher au premier ticket. Un cadrage solide permet à toute l'équipe de partir dans la même direction et d'éviter les mauvaises surprises en cours de route.",
    exemple: "DynamicSpace : phase de cadrage de 3 mois — cahier des charges, budget, risques, planning — avant la première story dans Jira.",
  },
  {
    id: 'confluence',
    number: '12',
    term: 'Confluence',
    definition: "Mon espace de documentation vivante. Je l'utilise pour centraliser les spécifications, les comptes rendus, les décisions d'architecture et les guides utilisateur, pour que toute l'équipe trouve facilement une information claire et à jour.",
    exemple: "DynamicSpace + CashNow : documentation maintenue à jour en temps réel. Tableau de bord d'avancement visible par toute l'équipe.",
  },
]

export function Lexique() {
  return (
    <section id="lexique" className="pt-3 pb-24 md:pt-3 md:pb-32" style={{ background: 'var(--color-bg)' }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">

        <div className="mb-14">
          <SectionHeader
            number="05"
            label="Lexique"
            title={
              <span className="italic">
                Les mots du métier,<br />
                <span style={{ color: 'var(--color-accent-text)' }}>à ma façon.</span>
              </span>
            }
          />
          <p className="mt-5 max-w-xl text-[15px] leading-7" style={{ color: 'var(--color-text-muted)' }}>
            Les termes de la gestion de projet, définis comme je les vis au quotidien — avec les exemples concrets qui les ancrent dans la réalité.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {terms.map((term, index) => {
            const tint = tints[index % tints.length]
            return (
              <motion.div
                key={term.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
                className="flex flex-col overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-xl"
                style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', boxShadow: '0 8px 30px rgba(184,117,128,0.08)' }}
              >
                <div className="h-1 w-full" style={{ background: tint.bar }} aria-hidden="true" />
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="mb-4 flex items-baseline gap-3">
                    <span aria-hidden="true" className="font-display text-2xl font-black" style={{ color: tint.text }}>{term.number}</span>
                    <h3 className="text-xl font-black">{term.term}</h3>
                  </div>

                  <p className="text-sm leading-7" style={{ color: 'var(--color-text-muted)' }}>
                    {term.definition}
                  </p>

                  <div className="mt-auto pt-5">
                    <div className="rounded-xl p-4" style={{ background: tint.light }}>
                      <p className="text-xs leading-5" style={{ color: 'var(--color-text)' }}>
                        <span className="font-bold" style={{ color: tint.text }}>Ex. concret : </span>
                        {term.exemple}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="font-display text-[clamp(2rem,4.5vw,3.75rem)] font-black italic leading-tight tracking-tight">
            Méthode.{' '}
            <span style={{ color: 'var(--color-accent-text)' }}>Clarté.</span>
            {' '}<span style={{ color: 'var(--color-orange-text)' }}>Résultat.</span>
          </p>
          <div className="mx-auto mt-6 h-[3px] w-16" style={{ background: 'linear-gradient(90deg, var(--color-accent) 0%, var(--color-orange) 100%)' }} />
        </motion.div>
      </div>
    </section>
  )
}
