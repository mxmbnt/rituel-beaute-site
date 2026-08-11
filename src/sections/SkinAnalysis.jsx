import { Container, Badge, Display } from '../components/ui.jsx'
import { about } from '../data/site.js'

/** Section "3 étapes" de la template, sur fond gris clair. */
export function SkinAnalysis() {
  const { kicker, text, items } = about.philosophy

  return (
    <section className="bg-cloud py-16 lg:py-24">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge>{kicker}</Badge>
            <Display className="mt-6" size="md">
              Ce qui <em className="font-serif italic font-light">me guide.</em>
            </Display>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-body">{text}</p>
        </div>

        <ol className="mt-12 grid gap-10 border-y border-line py-10 lg:grid-cols-3 lg:gap-12">
          {items.map((p, i) => (
            <li key={p.title}>
              <p className="text-[14px] text-body">{`{ Pilier ${i + 1} }`}</p>
              <h4 className="mt-3 text-[20px] font-normal">{p.title}</h4>
              <p className="mt-3 text-[15px] leading-relaxed text-body">{p.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
