import { useParams, Navigate } from 'react-router-dom'
import { Container } from '../components/ui.jsx'
import { PageHeader } from '../components/Layout.jsx'
import { RichText } from '../components/RichText.jsx'
import { legalPages } from '../data/site.js'
import content from '../data/content.json'

export default function Legal() {
  const { slug } = useParams()
  const page = legalPages.find((p) => p.slug === slug)
  const doc = content.legal[slug]
  if (!page || !doc) return <Navigate to="/404" replace />

  return (
    <>
      <PageHeader title={page.title} />
      <Container className="py-12 lg:py-16">
        <article className="mx-auto max-w-2xl">
          <RichText blocks={doc.blocks} />
        </article>
      </Container>
    </>
  )
}
