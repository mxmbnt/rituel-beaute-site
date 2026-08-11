import { Container, Button, Display } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-cloud pt-24">
      <Container className="text-center">
        <p className="font-serif text-[64px] font-light leading-none">404</p>
        <Display className="mt-6" size="md">
          Cette page a pris <em className="font-serif italic font-light">un jour de repos.</em>
        </Display>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-body">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button to="/" variant="dark" circle>
            Retour à l'accueil
          </Button>
          <Button to="/prestations" variant="outline" arrow>
            Voir les prestations
          </Button>
        </div>
      </Container>
    </section>
  )
}
