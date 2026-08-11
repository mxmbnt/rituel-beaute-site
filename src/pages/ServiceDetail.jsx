import { useParams, Navigate } from 'react-router-dom'
import { Container, Button, Display } from '../components/ui.jsx'
import { Faq } from '../sections/Faq.jsx'
import { services, prices, brand } from '../data/site.js'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find((s) => s.slug === slug)
  if (!service) return <Navigate to="/404" replace />

  const items = prices.filter((p) => p.category === slug)
  // Épilations et onglerie sont découpées en sous-groupes (visage / corps / maillot…).
  const groups = [...new Set(items.map((i) => i.group).filter(Boolean))]

  const rows = (list) =>
    list.map((item) => (
      <article key={item.name} className="card p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-[22px] font-light tracking-[-0.01em]">{item.name}</h3>
            {item.description && <p className="mt-2 text-[15px] leading-relaxed text-body">{item.description}</p>}
          </div>
          <div className="shrink-0 sm:text-right">
            <p className="font-serif text-[26px] font-light leading-tight">{item.price}</p>
            {item.duration && item.duration !== '-' && (
              <p className="mt-1 text-[13px] text-body">{item.duration}</p>
            )}
          </div>
        </div>
      </article>
    ))

  return (
    <>
      {/* En-tête visuel, identique à la template */}
      <section className="relative min-h-[560px] overflow-hidden">
        <img src={service.cover} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/30" />
        <Container className="relative flex min-h-[560px] flex-col justify-end pb-14 pt-40 text-white">
          <Display as="h1" size="xl" className="max-w-3xl">
            {service.title}
          </Display>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/85">
            {service.intro.paragraphs[0]}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={brand.booking} variant="light" circle>
              Prendre rendez-vous
            </Button>
            <Button to="/tarifs" variant="ghostDark" arrow>
              Voir tous les tarifs
            </Button>
          </div>
        </Container>
      </section>

      {/* Détail des prestations */}
      <section className="py-16 lg:py-24">
        <Container>
          {groups.length ? (
            <div className="flex flex-col gap-10">
              {groups.map((g) => (
                <div key={g}>
                  <h2 className="mb-5 text-[22px] font-light tracking-[-0.01em]">{g}</h2>
                  <div className="flex flex-col gap-5">{rows(items.filter((i) => i.group === g))}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-5">{rows(items)}</div>
          )}

          <div className="mt-10 flex justify-center">
            <Button href={brand.booking} variant="sand" arrow>
              Réserver ce soin
            </Button>
          </div>
        </Container>
      </section>

      <Faq />
    </>
  )
}
