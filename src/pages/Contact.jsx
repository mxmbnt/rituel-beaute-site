import { useState } from 'react'
import { Container, Button, Badge, Display } from '../components/ui.jsx'
import { PageHeader } from '../components/Layout.jsx'
import { Faq } from '../sections/Faq.jsx'
import { brand } from '../data/site.js'

const fields = [
  { name: 'name', label: 'Nom complet', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Téléphone (optionnel)', type: 'tel' },
  { name: 'subject', label: 'Sujet', type: 'text', required: true },
  { name: 'message', label: 'Message', type: 'textarea', required: true, full: true },
]

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.address)}`

export default function Contact() {
  const [sent, setSent] = useState(false)

  // Formulaire de démo : aucun envoi réel, à brancher sur un service d'e-mail.
  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <PageHeader
        badge="Me Trouver"
        title="Contact"
        text="Une question, une envie ? N'hésitez pas à me contacter. Je suis là pour vous guider dans le choix de vos soins."
      />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-16">
            {/* Coordonnées et horaires */}
            <div className="flex flex-col gap-6">
              <div className="card p-6">
                <p className="text-[13px] text-body">Adresse</p>
                <p className="mt-1 text-[20px] font-normal">21 rue du Vercors</p>
                <p className="mt-1 text-[14px] text-body">42230 Roche la Molière</p>
                <a href={mapsUrl} target="_blank" rel="noreferrer" className="link-underline mt-4 inline-block text-[14px]">
                  Ouvrir dans Google Maps
                </a>
              </div>

              <div className="card p-6">
                <p className="text-[13px] text-body">Email</p>
                <a href={`mailto:${brand.email}`} className="mt-1 block text-[18px] font-normal break-all">
                  {brand.email}
                </a>
              </div>

              <div className="card p-6">
                <p className="text-[13px] text-body">Mes horaires</p>
                <dl className="mt-3 flex flex-col gap-2.5">
                  {brand.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4 text-[14px]">
                      <dt>{h.day}</dt>
                      <dd className="text-right text-body">
                        {h.time}
                        {h.note && <span className="block text-[12px]">({h.note})</span>}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 border-t border-line pt-4 text-[13px] leading-relaxed text-body">
                  <span className="text-ink">Bon à savoir :</span> {brand.hoursNote}
                </p>
              </div>

              <Button href={brand.booking} variant="dark" circle className="w-fit">
                Réserver sur Planity
              </Button>
            </div>

            {/* Formulaire */}
            <div>
              <Badge>Une question ?</Badge>
              <Display className="mt-6" size="sm">
                Écrivez-moi
              </Display>
              <p className="mt-3 text-[15px] text-body">
                Remplissez le formulaire et je vous réponds rapidement
              </p>

              <form onSubmit={handleSubmit} className="card mt-8 grid gap-5 p-7 sm:grid-cols-2 lg:p-10">
                {fields.map((f) => (
                  <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
                    <label htmlFor={f.name} className="mb-2 block text-[14px] text-body">
                      {f.label} {f.required && <span className="text-sand">*</span>}
                    </label>
                    {f.type === 'textarea' ? (
                      <textarea
                        id={f.name}
                        name={f.name}
                        required={f.required}
                        rows={6}
                        className="w-full rounded-[10px] border border-line bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-ink/40"
                      />
                    ) : (
                      <input
                        id={f.name}
                        name={f.name}
                        type={f.type}
                        required={f.required}
                        className="w-full rounded-[10px] border border-line bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-ink/40"
                      />
                    )}
                  </div>
                ))}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="rounded-pill bg-ink px-7 py-3 text-[14px] text-white transition-colors hover:bg-ink/90"
                  >
                    Envoyer le message
                  </button>
                  {sent && (
                    <p className="mt-4 text-[14px] text-body">
                      Merci, votre message a bien été pris en compte. (Formulaire de démo, aucun envoi réel.)
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {/* Emplacement */}
      <section className="bg-cloud py-16 lg:py-24">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Badge>Où me trouver</Badge>
            <Display className="mt-6" size="md">
              Mon <em className="font-serif italic font-light">emplacement</em>
            </Display>
            <p className="mt-4 text-[15px] text-body">
              Au cœur de Roche la Molière, à quelques minutes de Saint-Étienne
            </p>
          </div>

          <div className="card mx-auto mt-10 flex max-w-2xl flex-col items-center gap-4 p-8 text-center">
            <h3 className="text-[20px] font-light">{brand.name}</h3>
            <p className="text-[15px] text-body">{brand.address}</p>
            <Button href={mapsUrl} variant="outline" arrow>
              Ouvrir dans Google Maps
            </Button>
          </div>
        </Container>
      </section>

      <Faq />
    </>
  )
}
