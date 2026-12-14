import { Check } from 'lucide-react'
import { afterFounding } from '@/lib/content'
import { SectionHeading } from './section-heading'
import { VimeoFacade } from './vimeo-facade'

export function AfterFounding() {
  return (
    <section className="bg-secondary py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Laufender Betrieb"
            title="Nach der Gründung"
            intro="Auch nach der Eintragung können Sie sich bei mir melden. Wir besprechen die nächsten Schritte, wenn sich in Ihrer Gesellschaft etwas verändert oder eine Frage offen bleibt."
          />
          <ul className="reveal flex flex-col gap-4">
            {afterFounding.map((item) => (
              <li key={item} className="flex items-start gap-4">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <div className="reveal flex flex-col gap-3 border-t border-border pt-8">
            <h3 className="font-serif text-2xl font-light">Was Ihre Kft. im Alltag braucht</h3>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              Nach der Eintragung bleiben Bank, Buchhaltung, Behördenpost, Unterlagen und laufende Pflichten in einem
              klaren Ablauf. HUNCONSULT koordiniert die nächsten Schritte und bindet bei Bedarf die zuständigen
              Fachpartner ein.
            </p>
          </div>
        </div>

        <div className="reveal">
          <VimeoFacade
            videoId="1228749683"
            poster="/images/budapest-parlament-aerial-2.webp"
            title="HUNCONSULT – Kft. in Ungarn persönlich begleitet"
          />
        </div>
      </div>
    </section>
  )
}
