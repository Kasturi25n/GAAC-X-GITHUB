import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { lessonDiagrams } from './index'
import { LessonDiagramFigure } from './LessonDiagramFigure'

describe('LessonDiagramFigure', () => {
  it.each(Object.keys(lessonDiagrams))('renders %s with caption and text description', (key) => {
    const { container } = render(<LessonDiagramFigure diagramKey={key} />)
    expect(screen.getByText(lessonDiagrams[key].caption)).toBeInTheDocument()
    expect(screen.getByText(lessonDiagrams[key].description)).toBeInTheDocument()
    expect(container.querySelector('svg')).not.toBeNull()
  })

  it('renders nothing for unknown or missing keys', () => {
    expect(render(<LessonDiagramFigure diagramKey="nope" />).container).toBeEmptyDOMElement()
    expect(render(<LessonDiagramFigure />).container).toBeEmptyDOMElement()
  })
})
