import type { InterestRequest } from '../content'
import { ContactForm } from './ContactForm'

interface ContactSectionProps {
  interestRequest: InterestRequest | null
}

export function ContactSection({ interestRequest }: ContactSectionProps) {
  return (
    <section
      id="contacto"
      className="section contact on-dark"
      aria-labelledby="contact-title"
    >
      <div className="container contact__grid">
        <div className="contact__copy">
          <h2 id="contact-title" className="display-2">
            Cuéntanos de tu negocio.
          </h2>
          <p className="contact__lede">
            Déjanos tus datos y te escribimos para coordinar una demostración,
            activar tu prueba o resolver tus dudas.
          </p>

          <ol className="contact__steps">
            <li>
              <span aria-hidden="true">1</span>
              <p>
                <strong>Nos escribes.</strong> Cuéntanos qué tipo de negocio
                tienes y qué necesitas ordenar.
              </p>
            </li>
            <li>
              <span aria-hidden="true">2</span>
              <p>
                <strong>Coordinamos.</strong> Agendamos una demostración o
                revisamos las condiciones de tu prueba.
              </p>
            </li>
            <li>
              <span aria-hidden="true">3</span>
              <p>
                <strong>Instalamos contigo.</strong> Te acompañamos con la firma
                electrónica, la numeración y la carga de tus datos.
              </p>
            </li>
          </ol>

          <p className="contact__note">
            Tu certificado .p12 nunca se pide ni se envía por esta web: la
            firma electrónica se queda en tu equipo.
          </p>
        </div>

        <div className="contact__panel">
          <ContactForm interestRequest={interestRequest} />
        </div>
      </div>
    </section>
  )
}
