import { Container, Badge, Display, Button } from '../components/ui.jsx'
import { Accordion } from '../components/Accordion.jsx'
import { services } from '../data/site.js'

/** Section FAQ de la template : colonne sticky à gauche, accordéon à droite. */
export function Faq() {
  const advice = services.find((s) => s.advice)?.advice
  const items = advice.items.map((a) => ({ q: a.skin, a: `${a.care} — ${a.text}` }))

  return (
    <section className="pb-16 lg:pb-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[340px_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Badge>Conseils</Badge>
            <Display className="mt-6" size="sm">
              Quel soin pour <em className="font-serif italic font-light">votre peau ?</em>
            </Display>
            <p className="mt-4 text-[15px] leading-relaxed text-body">
              Chaque soin débute par un diagnostic personnalisé pour adapter le protocole à votre type de peau.
            </p>
            <p className="mt-8 text-[14px] text-body">Une question ? Je suis là pour vous guider.</p>
            <Button to="/contact" variant="outline" arrow className="mt-4">
              Me contacter
            </Button>
          </div>

          <Accordion items={items} />
        </div>
      </Container>
    </section>
  )
}
