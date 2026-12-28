import { useCallback, useState } from 'react'
import type { ContactInterest, InterestRequest } from './content'
import { ContactSection } from './components/ContactSection'
import { FaqSection } from './components/FaqSection'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { ProblemsSection } from './components/ProblemsSection'
import { ProductModules } from './components/ProductModules'
import { ProofStrip } from './components/ProofStrip'
import { SistemaGallery } from './components/SistemaGallery'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { SriFlow } from './components/SriFlow'
import { VetxiSection } from './components/VetxiSection'
import './landing.css'

export function LandingPage() {
  const [interestRequest, setInterestRequest] = useState<InterestRequest | null>(
    null,
  )

  const requestInterest = useCallback((value: ContactInterest) => {
    setInterestRequest((current) => ({
      value,
      nonce: (current?.nonce ?? 0) + 1,
    }))
  }, [])

  const requestDemo = useCallback(() => requestInterest('demo'), [requestInterest])
  const requestTrial = useCallback(() => requestInterest('trial'), [requestInterest])

  return (
    <div className="site">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <SiteHeader onRequestDemo={requestDemo} />

      <main id="contenido">
        <Hero onRequestDemo={requestDemo} onRequestTrial={requestTrial} />
        <ProofStrip />
        <ProblemsSection />
        <ProductModules />
        <SistemaGallery onRequestDemo={requestDemo} />
        <SriFlow />
        <VetxiSection />
        <HowItWorks />
        <FaqSection />
        <ContactSection interestRequest={interestRequest} />
      </main>

      <SiteFooter />
    </div>
  )
}
