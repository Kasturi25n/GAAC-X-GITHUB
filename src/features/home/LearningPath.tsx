import { Link } from 'react-router-dom'
import { lessons } from '@/data/learning'
import { lessonPreviews } from './homeContent'
import { Section } from './Section'

export function LearningPath() {
  return (
    <Section
      id="learn-heading"
      title="Start from first principles"
      intro="Short lessons that build on each other, from what gravity does to why observatories travel 1.5 million km to work."
      more={{ to: '/learn', label: 'All lessons' }}
      className="border-t border-line"
    >
      <ol className="border-t border-ink/15">
        {lessonPreviews(lessons).map((l, i) => (
          <li key={l.id} className="border-b border-line">
            <Link to={`/learn/${l.id}`} className="group grid grid-cols-[2.5rem_1fr] gap-x-4 py-6 sm:grid-cols-[4rem_1fr_auto] sm:items-baseline">
              <span className="font-display text-xl font-semibold text-muted">{i + 1}</span>
              <span>
                <span className="block text-xl font-semibold transition-colors group-hover:text-accent-strong sm:text-2xl">{l.title}</span>
                {l.summary && <span className="mt-1 block max-w-2xl leading-relaxed text-muted">{l.summary}</span>}
              </span>
              {l.minutes && <span className="col-start-2 mt-2 text-sm text-muted sm:col-start-3 sm:mt-0">{l.minutes} min</span>}
            </Link>
          </li>
        ))}
      </ol>
    </Section>
  )
}
