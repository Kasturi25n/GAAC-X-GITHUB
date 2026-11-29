import { useNavigate, useParams } from 'react-router-dom'
import { Container, PageHeader } from '@/components/ui'
import { getPoint } from '@/data/lagrange-points'
import { PointInfoPanel } from '@/features/lagrange-explorer/PointInfoPanel'
import { PointSelector } from '@/features/lagrange-explorer/PointSelector'
import { VisualizationPanel } from '@/features/lagrange-explorer/VisualizationPanel'
import { LagrangePointIdSchema, type LagrangePointId } from '@/types/content'

const DEFAULT_POINT: LagrangePointId = 'L1'

export default function ExplorerPage() {
  const { pointId } = useParams()
  const navigate = useNavigate()
  const parsed = LagrangePointIdSchema.safeParse(pointId?.toUpperCase())
  const selected = parsed.success ? parsed.data : DEFAULT_POINT
  const invalid = pointId !== undefined && !parsed.success
  const point = getPoint(selected)
  // replace: stepping through points shouldn't flood the back button history.
  const select = (id: LagrangePointId) => navigate(`/explore/${id}`, { replace: true })

  return (
    <>
      <PageHeader eyebrow="Interactive explorer" title="The five Sun–Earth Lagrange points">
        Choose a point to see where it is, why it works, how stable it is and which missions use it.
      </PageHeader>
      <Container className="py-10 sm:py-14">
        {invalid && (
          <p role="alert" className="mb-6 rounded-md border border-accent/30 bg-accent/10 px-4 py-3 text-ink">
            There is no Lagrange point called “{pointId}”. Showing {DEFAULT_POINT} instead — pick any of L1 to L5 below.
          </p>
        )}
        <PointSelector selected={selected} onSelect={select} />
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
          <div className="lg:sticky lg:top-6 lg:self-start">
            <VisualizationPanel selected={selected} onSelect={select} />
          </div>
          {point ? <PointInfoPanel point={point} /> : <p className="text-muted">Information about {selected} is not available yet.</p>}
        </div>
      </Container>
    </>
  )
}
