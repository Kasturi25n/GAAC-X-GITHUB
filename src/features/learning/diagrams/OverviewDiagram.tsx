import { DiagramLegend } from '@/components/visualization/DiagramLegend'
import { LagrangeDiagram } from '@/components/visualization/LagrangeDiagram'

export function OverviewDiagram() {
  return (
    <div className="space-y-4">
      <LagrangeDiagram className="mx-auto max-w-xl" title="The Sun, Earth and the five Lagrange points, seen from a frame rotating with Earth" />
      <DiagramLegend compact />
    </div>
  )
}
