import { Container, Badge, Display, Button, CheckIcon } from '../components/ui.jsx'
import { PageHeader } from '../components/Layout.jsx'
import { Testimonials } from '../sections/Testimonials.jsx'
import { about, brand } from '../data/site.js'

export default function About() {
  return (
    <>
      <PageHeader
        title={
          <>
            Qui <em className="font-serif italic font-light">suis-je.</em>
          </>
        }
        text="Un institut intimiste où chaque cliente se sent unique et écoutée, à Roche la Molière."
      />

      {/* Portrait + présentation, mise en page de la template */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <img
              src={about.image}
              alt="Ruth, esthéticienne"
              className="h-[420px] w-full rounded-card object-cover lg:h-[560px]"
            />
            <div className="flex flex-col justify-center">
              <Display size="md">
                Je suis Ruth, <em className="font-serif italic font-light">votre esthéticienne.</em>
              </Display>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 30)} className="mt-5 max-w-xl text-[15px] leading-relaxed text-body">
                  {p}
                </p>
              ))}
              <ul className="mt-8 flex flex-col gap-3">
                {about.training.items.map((t) => (
                  <li key={t} className="flex items-center gap-3 text-[15px]">
                    <CheckIcon className="size-4 text-sand" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Philosophie, grille de cartes de la template */}
      <section className="pb-16 lg:pb-24">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Badge>{about.philosophy.kicker}</Badge>
            <Display className="mt-6" size="md">
              Ce qui <em className="font-serif italic font-light">me guide.</em>
            </Display>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-body">{about.philosophy.text}</p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {about.philosophy.items.map((p) => (
              <article key={p.title} className="card p-7">
                <h3 className="text-[20px] font-light">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{p.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Institut + prise de rendez-vous, deux cartes de la template */}
      <section className="pb-16 lg:pb-24">
        <Container>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="overflow-hidden rounded-card">
              <img src="/img/clinic.png" alt="L'institut" className="h-[380px] w-full object-cover" loading="lazy" />
            </article>
            <article className="card flex flex-col justify-center p-8 lg:p-12">
              <h3 className="text-[26px] font-light tracking-[-0.01em]">Venez découvrir l'institut</h3>
              <p className="mt-3 text-[15px] text-body">
                Je serai ravie de vous accueillir à {brand.city} pour un moment de détente rien qu'à vous.
              </p>
              <p className="mt-6 text-[15px] leading-relaxed text-body">{brand.address}</p>
              <Button href={brand.booking} variant="dark" arrow className="mt-8 w-fit">
                Réserver un soin
              </Button>
            </article>
          </div>
        </Container>
      </section>

      <Testimonials />
    </>
  )
}
