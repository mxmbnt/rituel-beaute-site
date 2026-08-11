import { Container, Display } from '../components/ui.jsx'
import { stats, institut } from '../data/site.js'

export function Stats() {
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <dl className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-serif text-[40px] font-light leading-none">{s.value}</span>
                <span className="mt-3 block text-[14px] text-body">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

/** Grande phrase centrée de la template, sous les chiffres. */
export function Balance() {
  return (
    <section className="pb-16 pt-6 lg:pb-24">
      <Container className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2.5 rounded-pill border border-line bg-white px-4 py-2 text-[14px]">
          <span className="size-3 rounded-full bg-sand" />
          {institut.kicker}
        </span>
        <Display className="mt-8 max-w-4xl" size="md">
          Votre parenthèse <em className="font-serif italic font-light">bien-être</em> à Roche la Molière
        </Display>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-body">{institut.intro}</p>
      </Container>
    </section>
  )
}
