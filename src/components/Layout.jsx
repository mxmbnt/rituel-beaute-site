import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Nav } from './Nav.jsx'
import { Footer } from './Footer.jsx'
import { Container, Badge, Display } from './ui.jsx'

/** Remet la page en haut à chaque changement de route. */
function ScrollToTop() {
  const { pathname } = useLocation()
  // Corps en bloc : une flèche concise renverrait la valeur de scrollTo,
  // que React interpréterait comme une fonction de nettoyage.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <ScrollToTop />
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

/** En-tête des pages intérieures : fond sable clair, sous la nav flottante. */
export function PageHeader({ badge, title, text, actions, className = '' }) {
  return (
    <section className={`bg-cloud pb-16 pt-36 lg:pb-24 lg:pt-44 ${className}`}>
      <Container>
        {badge && <Badge className="mb-6">{badge}</Badge>}
        <Display as="h1" size="xl" className="max-w-4xl">
          {title}
        </Display>
        {text && <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-body">{text}</p>}
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </Container>
    </section>
  )
}
