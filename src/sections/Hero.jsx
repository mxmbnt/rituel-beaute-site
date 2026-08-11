import { Container, Button } from '../components/ui.jsx'
import { brand, heroCategories } from '../data/site.js'

export function Hero() {
  return (
    <section className="relative min-h-[820px] overflow-hidden">
      <img
        src="/img/hero.png"
        alt=""
        className="absolute inset-0 size-full object-cover object-[60%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/20" />

      <Container className="relative flex min-h-[820px] flex-col justify-end pb-16 pt-40">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl text-white">
            <p className="font-serif text-[22px] italic font-light text-white/90">Bienvenue chez</p>
            <h1 className="display mt-2 text-[48px] sm:text-[64px] lg:text-[72px]">{brand.name}</h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/85">
              {brand.baseline}. Accordez-vous un moment rien qu'à vous, dans un cocon de douceur où chaque soin
              devient une invitation au lâcher-prise.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/prestations" variant="light" circle>
                Découvrir nos soins
              </Button>
              <Button href={brand.booking} variant="ghostDark" arrow>
                Prendre rendez-vous
              </Button>
            </div>
          </div>

          <ul className="flex max-w-md flex-wrap gap-2.5 lg:justify-end">
            {heroCategories.map((c) => (
              <li
                key={c}
                className="rounded-pill border border-white/25 bg-white/10 px-5 py-2.5 text-[14px] text-white backdrop-blur-sm"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
