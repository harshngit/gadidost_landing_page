import { MotionConfig } from 'framer-motion'
import { PortalNoticeProvider } from './components/PortalNotice'
import { PageTransitionProvider, usePageTransition } from './components/PageTransition'
import { Header } from './sections/Header'
import { HeroSection } from './sections/HeroSection'
import { MobileAppShowcase } from './sections/MobileAppShowcase'
import { ShipmentTrackingDemo } from './sections/ShipmentTrackingDemo'
import { FeaturesSection } from './sections/FeaturesSection'
import { FAQSection } from './sections/FAQSection'
import { CTASection } from './sections/CTASection'
import { Footer } from './sections/Footer'
import { ContactPage } from './pages/ContactPage'
import { TermsPage } from './pages/TermsPage'

function Pages() {
  const { path } = usePageTransition()
  if (path === '/contact') return <ContactPage />
  if (path === '/terms-and-conditions') return <TermsPage />
  return (
    <>
      <HeroSection />
      <MobileAppShowcase />
      <ShipmentTrackingDemo />
      <FeaturesSection />
      <FAQSection />
      <ContactPage />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PageTransitionProvider>
      <PortalNoticeProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Pages />
        </main>
        <Footer />
      </PortalNoticeProvider>
      </PageTransitionProvider>
    </MotionConfig>
  )
}
