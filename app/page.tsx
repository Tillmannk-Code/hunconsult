import { SiteHeader } from '@/components/site/site-header'
import { Hero } from '@/components/site/hero'
import { Services } from '@/components/site/services'
import { Process } from '@/components/site/process'
import { Stats } from '@/components/site/stats'
import { KftExplained } from '@/components/site/kft-explained'
import { AfterFounding } from '@/components/site/after-founding'
import { Testimonials } from '@/components/site/testimonials'
import { CtaBand } from '@/components/site/cta-band'
import { Faq } from '@/components/site/faq'
import { Blog } from '@/components/site/blog'
import { Contact } from '@/components/site/contact'
import { SiteFooter } from '@/components/site/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Process />
        <Stats />
        <KftExplained />
        <AfterFounding />
        <Testimonials />
        <CtaBand />
        <Faq />
        <Blog />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
