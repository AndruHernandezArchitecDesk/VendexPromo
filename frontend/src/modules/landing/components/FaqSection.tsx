import { PlusIcon } from '../../../shared/components/Icons'
import { faqs } from '../content'

export function FaqSection() {
  return (
    <section
      id="preguntas"
      className="section faq"
      aria-labelledby="faq-title"
    >
      <div className="container faq__layout">
        <div className="faq__intro">
          <h2 id="faq-title" className="display-2">
            Preguntas frecuentes.
          </h2>
          <p>
            Lo que más nos preguntan antes de probar Vendex. Si te falta algo,
            escríbenos desde el formulario y lo vemos.
          </p>
        </div>

        <div className="faq__list">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq__item">
              <summary>
                <span>{faq.question}</span>
                <PlusIcon className="faq__icon" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
