import { ButtonLink, PageHeader } from '@/components/ui'
import { Container } from '@/components/ui'

export default function NotFoundPage() {
  return (
    <>
      <PageHeader eyebrow="404" title="This point isn’t on our map.">
        The page you were looking for doesn’t exist, or it has moved.
      </PageHeader>
      <Container className="py-10">
        <ButtonLink to="/">Back to home</ButtonLink>
      </Container>
    </>
  )
}
