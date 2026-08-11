import { Link } from 'react-router-dom'
import { Container, Button } from './ui.jsx'
import { brand, nav, legalPages } from '../data/site.js'

const socials = [
  { name: 'Instagram', d: 'M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 3.2A6.6 6.6 0 1 0 18.6 12 6.6 6.6 0 0 0 12 5.4zm0 10.9A4.3 4.3 0 1 1 16.3 12 4.3 4.3 0 0 1 12 16.3zm6.9-11.1a1.5 1.5 0 1 1-1.5-1.5 1.5 1.5 0 0 1 1.5 1.5z' },
]

export function Footer() {
  return (
    <footer className="bg-cloud">
      <Container className="py-16 lg:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-lg">
            <h3 className="text-[26px] font-light tracking-[-0.01em]">{brand.name}</h3>
            <p className="mt-4 text-[14px] leading-relaxed text-body">{brand.tagline}</p>
          </div>
          <div className="flex gap-4">
            {socials.map((s) => (
              <a
                key={s.name}
                href="#"
                aria-label={`${s.name} ${brand.instagram}`}
                className="grid size-9 place-items-center rounded-full text-ink/70 transition-colors hover:text-ink"
              >
                <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h4 className="text-[18px] font-normal">Navigation</h4>
            <ul className="mt-5 flex flex-col gap-3">
              {nav.filter((n) => n.to !== '/').map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-[14px] text-body transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:border-l sm:border-line sm:pl-10">
            <h4 className="text-[18px] font-normal">Contact</h4>
            <ul className="mt-5 flex flex-col gap-4">
              <li className="text-[14px] text-body">{brand.address}</li>
              <li>
                <a href={`mailto:${brand.email}`} className="text-[14px] text-body transition-colors hover:text-ink">
                  {brand.email}
                </a>
              </li>
            </ul>
            <Button href={brand.booking} variant="dark" arrow className="mt-6">
              Prendre rendez-vous
            </Button>
          </div>

          <div className="sm:border-l sm:border-line sm:pl-10">
            <h4 className="text-[18px] font-normal">Horaires</h4>
            <dl className="mt-5 flex flex-col gap-2">
              {brand.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-4 text-[14px]">
                  <dt>{h.day}</dt>
                  <dd className="text-right text-body">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-8 text-[13px] text-body sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {brand.name}. Tous droits réservés.</p>
          <div className="flex gap-3">
            {legalPages.map((p, i) => (
              <span key={p.slug} className="flex gap-3">
                {i > 0 && <span aria-hidden="true">|</span>}
                <Link to={`/legal/${p.slug}`} className="transition-colors hover:text-ink">
                  {p.title}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
