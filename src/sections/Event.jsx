import { Container, Badge, Display, Button } from '../components/ui.jsx'
import { Accordion } from '../components/Accordion.jsx'
import { brand } from '../data/site.js'

/** Section "événement" de la template : visuel à gauche, accordéons et CTA à droite. */
export function Event() {
  const accordions = [
    { q: 'Mes horaires', items: brand.hours.map((h) => `${h.day} — ${h.time}${h.note ? ` (${h.note})` : ''}`) },
    { q: 'Bon à savoir', a: brand.hoursNote },
  ]

  return (
    <section className="pb-16 lg:pb-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[420px_1fr] lg:gap-14">
          <img
            src="/img/blog-laser.png"
            alt=""
            className="h-[420px] w-full rounded-card object-cover lg:h-[560px]"
            loading="lazy"
          />

          <div className="flex flex-col justify-center">
            <Badge className="w-fit">Prête à vous faire chouchouter ?</Badge>
            <Display className="mt-6" size="md">
              Réservez votre <em className="font-serif italic font-light">moment de détente.</em>
            </Display>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-body">
              Offrez-vous une pause bien méritée. Je vous accueille du lundi au samedi pour un moment rien qu'à
              vous, loin du quotidien.
            </p>

            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-body">
              <li className="flex items-center gap-2">
                <span aria-hidden="true">📍</span>
                {brand.address}
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true">✉️</span>
                {brand.email}
              </li>
            </ul>

            <Accordion items={accordions} className="mt-8" />

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-end">
              <Button href={brand.booking} variant="outline" circle>
                Prendre rendez-vous
              </Button>
            </div>
            <p className="mt-3 text-right text-[13px] text-body">
              Réservation en ligne 24h/24 ● Réponse rapide par email
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
