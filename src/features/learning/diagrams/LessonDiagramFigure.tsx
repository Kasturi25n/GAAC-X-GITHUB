import { useId } from 'react'
import { getLessonDiagram } from './index'

/** Renders a lesson's diagram with caption and text alternative. Unknown keys render nothing. */
export function LessonDiagramFigure({ diagramKey }: { diagramKey?: string }) {
  const descId = useId()
  const diagram = getLessonDiagram(diagramKey)
  if (!diagram) return null
  const { Component, caption, description, conceptual } = diagram

  return (
    <figure className="rounded-card border border-line bg-card p-5 sm:p-8">
      <Component describedBy={descId} />
      <figcaption className="mt-5 text-base leading-relaxed text-muted">
        {conceptual && <span className="mr-2 font-medium text-ink">Conceptual, not to scale.</span>}
        {caption}
      </figcaption>
      <details className="mt-3 text-sm text-muted">
        <summary className="cursor-pointer font-medium text-ink">Text description of this diagram</summary>
        <p id={descId} className="mt-2 max-w-[65ch] leading-relaxed">{description}</p>
      </details>
    </figure>
  )
}
