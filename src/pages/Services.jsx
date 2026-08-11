import { Container, Button } from '../components/ui.jsx'
import { PageHeader } from '../components/Layout.jsx'
import { ServiceCard } from '../sections/ServicesList.jsx'
import { Faq } from '../sections/Faq.jsx'
import { services, brand } from '../data/site.js'

export default function Services() {
  return (
    <>
      <PageHeader
        title={
          <>
            Des soins <em className="font-serif italic font-light">pensés pour vous.</em>
          </>
        }
        text="Chaque prestation est réalisée avec soin et attention, dans un cadre apaisant où votre bien-être est ma priorité."
        actions={
          <>
            <Button href={brand.booking} variant="dark" circle>
              Prendre rendez-vous
            </Button>
            <Button to="/tarifs" variant="outline" arrow>
              Voir tous les tarifs
            </Button>
          </>
        }
      />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="flex flex-col gap-5">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </Container>
      </section>

      <Faq />
    </>
  )
}
