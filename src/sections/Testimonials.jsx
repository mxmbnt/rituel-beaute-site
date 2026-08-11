import { Container, Badge, Display, Stars } from '../components/ui.jsx'
import { testimonials } from '../data/site.js'

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Badge>Témoignages</Badge>
          <Display className="mt-6" size="md">
            Elles ont testé, <em className="font-serif italic font-light">elles en parlent</em>
          </Display>
          <p className="mt-4 text-[15px] text-body">Vos retours sont ma plus belle récompense.</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.author} className="card flex flex-col gap-6 p-7">
              <Stars />
              <blockquote className="text-[15px] leading-relaxed text-body">{t.quote}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-sand-soft font-serif text-[18px]">
                  {t.initial}
                </span>
                <span className="text-[15px]">{t.author}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
