import { AfterFounding } from '@/components/site/after-founding'
import { Contact } from '@/components/site/contact'
import { CtaBand } from '@/components/site/cta-band'
import { Faq } from '@/components/site/faq'
import { Hero } from '@/components/site/hero'
import { IntroFullservice } from '@/components/site/intro-fullservice'
import { KftExplained } from '@/components/site/kft-explained'
import { Pillars } from '@/components/site/pillars'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { StartSteps } from '@/components/site/start-steps'
import { Testimonials } from '@/components/site/testimonials'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-col gap-[30px]">
        <Hero />
        <IntroFullservice />
        <Pillars />
        <StartSteps />
        <AfterFounding />
        <KftExplained />
        <Testimonials />
        <Faq />
        <Contact />
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
