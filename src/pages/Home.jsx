import { Hero } from '../sections/Hero.jsx'
import { Stats, Balance } from '../sections/Stats.jsx'
import { Bento } from '../sections/Bento.jsx'
import { ServicesList } from '../sections/ServicesList.jsx'
import { SkinAnalysis } from '../sections/SkinAnalysis.jsx'
import { Testimonials } from '../sections/Testimonials.jsx'
import { Event } from '../sections/Event.jsx'
import { Faq } from '../sections/Faq.jsx'

// Ordre des sections identique à la template Éclat.
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Balance />
      <Bento />
      <ServicesList />
      <SkinAnalysis />
      <Testimonials />
      <Event />
      <Faq />
    </>
  )
}
