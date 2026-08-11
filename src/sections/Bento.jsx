import { Container, TextLink, CheckIcon } from '../components/ui.jsx'
import { institut, about, services } from '../data/site.js'

/** Bento de la template : grande carte visuelle à gauche, deux cartes à droite. */
export function Bento() {
  const pillars = about.philosophy.items.map((p) => p.title)
  const [first, second] = services

  return (
    <section className="pb-16 lg:pb-24">
      <Container>
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="relative min-h-[430px] overflow-hidden rounded-card lg:min-h-[590px]">
            <img src={institut.image} alt="" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/30" />
            <div className="relative flex h-full flex-col justify-between p-7 text-white">
              <span className="inline-flex w-fit items-center rounded-pill border border-white/25 bg-white/10 px-4 py-2 text-[13px] backdrop-blur-sm">
                {institut.kicker}
              </span>

              <div>
                <h3 className="display text-[36px] sm:text-[44px]">
                  Un écrin de douceur
                  <br />
                  <em className="font-serif italic font-light">dans la Loire</em>
                </h3>
                <ul className="mt-6 flex flex-col gap-3">
                  {pillars.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-[14px] text-white/90">
                      <CheckIcon />
                      {p}
                    </li>
                  ))}
                </ul>
                <TextLink to="/qui-suis-je" className="mt-7 text-white">
                  En savoir plus
                </TextLink>
              </div>
            </div>
          </article>

          <div className="grid gap-5">
            {[first, second].map((s) => (
              <article key={s.slug} className="card flex flex-col justify-center p-7">
                <h3 className="text-[26px] font-light tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-body">{s.excerpt}</p>
                <TextLink to={`/prestations/${s.slug}`} className="mt-6 w-fit">
                  Voir les soins
                </TextLink>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
