import { Container, Badge, Display, Button, TextLink } from '../components/ui.jsx'
import { services } from '../data/site.js'

/** Carte de prestation de la template : image à gauche, contenu à droite. */
export function ServiceCard({ service }) {
  return (
    <article className="card flex flex-col gap-6 p-5 sm:flex-row">
      <img
        src={service.image}
        alt={service.title}
        className="h-[240px] w-full shrink-0 rounded-[10px] object-cover sm:w-[190px]"
        loading="lazy"
      />
      <div className="flex flex-1 flex-col justify-between gap-6 py-1 sm:pr-2">
        <div>
          {service.popular && (
            <span className="mb-5 inline-flex rounded-[10px] bg-sand-soft px-4 py-2 text-[13px]">
              {service.kicker}
            </span>
          )}
          <h3 className="text-[26px] font-light tracking-[-0.01em]">{service.title}</h3>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-body">{service.excerpt}</p>
        </div>
        <TextLink to={`/prestations/${service.slug}`} className="w-fit">
          Voir les soins
        </TextLink>
      </div>
    </article>
  )
}

export function ServicesList() {
  return (
    <section className="pb-16 lg:pb-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Badge>Mes Prestations</Badge>
            <Display className="mt-6" size="md">
              Des soins <em className="font-serif italic font-light">pensés pour vous.</em>
            </Display>
            <p className="mt-4 text-[15px] leading-relaxed text-body">
              Massages, soins du visage, épilations ou onglerie — chaque prestation est réalisée avec passion et
              savoir-faire.
            </p>
            <Button to="/prestations" variant="sand" arrow className="mt-7">
              Voir tous nos soins
            </Button>
          </div>

          <div className="flex flex-col gap-5">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
