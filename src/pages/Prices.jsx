import { useState } from 'react'
import { Container, Button } from '../components/ui.jsx'
import { PageHeader } from '../components/Layout.jsx'
import { services, prices, brand } from '../data/site.js'

const filters = [{ slug: 'all', title: 'Tout' }, ...services.map((s) => ({ slug: s.slug, title: s.title }))]

export default function Prices() {
  const [active, setActive] = useState('all')
  const list = active === 'all' ? prices : prices.filter((p) => p.category === active)

  return (
    <>
      <PageHeader
        badge="Tarifs"
        title={
          <>
            Tous mes <em className="font-serif italic font-light">tarifs</em>
          </>
        }
        text="Des prix clairs et sans surprise. Chaque soin est réalisé avec des produits professionnels sélectionnés avec soin."
        actions={
          <>
            <Button href={brand.booking} variant="dark" circle>
              Prendre rendez-vous
            </Button>
            <Button to="/prestations" variant="outline" arrow>
              Voir les prestations
            </Button>
          </>
        }
      />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="no-scrollbar -mx-6 flex gap-2.5 overflow-x-auto px-6 pb-2">
            {filters.map((f) => (
              <button
                key={f.slug}
                type="button"
                onClick={() => setActive(f.slug)}
                className={`shrink-0 rounded-pill border px-5 py-2.5 text-[14px] transition-colors ${
                  active === f.slug ? 'border-transparent bg-sand text-ink' : 'border-line text-body hover:text-ink'
                }`}
              >
                {f.title}
              </button>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3">
            {list.map((item) => (
              <div
                key={`${item.category}-${item.name}`}
                className="card flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="max-w-2xl">
                  <h3 className="text-[18px] font-normal">{item.name}</h3>
                  {item.description && <p className="mt-1.5 text-[15px] text-body">{item.description}</p>}
                </div>
                <div className="flex shrink-0 items-center gap-5 sm:flex-col sm:items-end sm:gap-1">
                  <p className="font-serif text-[24px] font-light leading-none">{item.price}</p>
                  {item.duration && item.duration !== '-' && (
                    <p className="text-[13px] text-body">{item.duration}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

    </>
  )
}
