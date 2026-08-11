import { useState } from 'react'

/** Accordéon du template : bordure fine, + qui pivote en ×. */
export function Accordion({ items, tone = 'light', className = '' }) {
  const [open, setOpen] = useState(null)
  const dark = tone === 'dark'

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div
            key={item.q}
            className={`overflow-hidden rounded-card border ${dark ? 'border-white/20' : 'border-line'}`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
            >
              <span className={`text-[18px] ${dark ? 'text-white' : 'text-ink'}`}>{item.q}</span>
              <span
                className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''} ${
                  dark ? 'text-white' : 'text-ink'
                }`}
              >
                <svg viewBox="0 0 24 24" fill="none" className="size-5">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </span>
            </button>

            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className={`px-6 pb-5 text-[15px] leading-relaxed ${dark ? 'text-white/70' : 'text-body'}`}>
                  {item.a && <p>{item.a}</p>}
                  {item.items && (
                    <ul className="flex flex-col gap-2">
                      {item.items.map((li) => (
                        <li key={li} className="flex gap-2.5">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-current opacity-60" />
                          {li}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
