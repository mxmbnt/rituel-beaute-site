import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Container, Button } from './ui.jsx'
import { brand, nav } from '../data/site.js'

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-50 pt-4">
      <Container>
        <div className="pointer-events-auto rounded-card bg-white px-6 py-4 shadow-[0_2px_4px_rgba(0,0,0,0.06)]">
          <div className="flex items-center justify-between gap-6">
            <Link to="/" className="text-[22px] tracking-[-0.01em]">
              {brand.name}
            </Link>

            <nav className="hidden items-center gap-7 lg:flex">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `text-[14px] transition-colors ${isActive ? 'text-ink' : 'text-body hover:text-ink'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Button href={brand.booking} variant="outline" circle className="hidden sm:inline-flex">
                Prendre RDV
              </Button>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label="Menu"
                aria-expanded={open}
                className="grid size-10 place-items-center rounded-full border border-line lg:hidden"
              >
                <svg viewBox="0 0 24 24" fill="none" className="size-5">
                  <path
                    d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'}
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {open && (
            <nav className="mt-4 flex flex-col gap-1 border-t border-line pt-4 lg:hidden">
              {[...nav, { label: 'Contact', to: '/contact' }].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-2 py-2.5 text-[15px] ${isActive ? 'bg-cloud text-ink' : 'text-body'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          )}
        </div>
      </Container>
    </header>
  )
}
