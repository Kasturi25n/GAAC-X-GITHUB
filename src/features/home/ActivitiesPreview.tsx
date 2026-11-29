import { Link } from 'react-router-dom'
import { Section } from './Section'

const ACTIVITIES = [
  { key: 'quiz', title: 'Quiz', text: 'Check what you know about the five points and the missions that use them.' },
  { key: 'matching', title: 'Match the missions', text: 'Pair each spacecraft with the Lagrange point it works from.' },
  { key: 'identification', title: 'Find the point', text: 'A point on the diagram is unlabelled. Can you tell which one it is?' },
]

export function ActivitiesPreview() {
  return (
    <Section
      id="activities-heading"
      title="Try it yourself"
      intro="Quick activities for a classroom, a workshop or a few spare minutes."
      more={{ to: '/activities', label: 'All activities' }}
      className="bg-sand/60"
    >
      <ul className="grid gap-px overflow-hidden rounded-card border border-ink/10 bg-ink/10 md:grid-cols-3">
        {ACTIVITIES.map((a) => (
          <li key={a.key} className="bg-paper">
            <Link to={`/activities?a=${a.key}`} className="group flex h-full flex-col p-6 sm:p-8">
              <h3 className="text-xl font-semibold transition-colors group-hover:text-accent-strong sm:text-2xl">{a.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{a.text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
