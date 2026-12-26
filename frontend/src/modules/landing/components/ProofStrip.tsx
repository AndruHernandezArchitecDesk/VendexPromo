import { proofPoints } from '../content'

export function ProofStrip() {
  return (
    <section className="proof-strip" aria-label="Datos clave de Vendex">
      <ul className="container proof-strip__list">
        {proofPoints.map((point) => (
          <li key={point.value} className="proof-strip__item">
            <strong>{point.value}</strong>
            <span>{point.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
