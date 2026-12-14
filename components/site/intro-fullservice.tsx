import { ArrowRight, ChevronRight } from 'lucide-react'
import { fullservice } from '@/lib/content'
import { VimeoFacade } from './vimeo-facade'

export function IntroFullservice() {
  return (
    <section id="leistungen" className="site-card py-20 lg:py-28">
      <div className="site-container flex flex-col gap-16">
        <div className="reveal mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <span className="eyebrow-pill">Hunconsult</span>
          <h2 className="text-balance font-heading text-4xl font-medium md:text-[48px]">Gründen, gut begleitet</h2>
          <p className="text-pretty text-[17px] leading-relaxed text-muted-foreground">
            Sie überlegen, ob eine Kft. zu Ihrem Vorhaben passt? Erzählen Sie mir, was Sie in Ungarn planen. Gemeinsam
            klären wir, welche Fragen vor einer Gründung wichtig sind und welche nächsten Schritte sich daraus ergeben.
          </p>
        </div>

        <hr className="border-border" />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <VimeoFacade
              videoId="1228749683"
              poster="/images/hero-norbert-peter.jpg"
              title="HUNCONSULT – Kft. in Ungarn persönlich begleitet"
            />
          </div>

          <div className="reveal flex flex-col items-center gap-7 text-center">
            <h3 className="font-heading text-3xl font-medium md:text-[44px]">Ihr Fullservice-Paket</h3>
            <p className="text-pretty text-[17px] leading-relaxed text-muted-foreground">
              Wenn Sie sich für eine Gründung entscheiden, bereiten wir Ihre Kft. auf Deutsch vor und koordinieren die
              erforderlichen Schritte bei Anwalt, Bank und Behörden. Unabhängige Partner übernehmen die rechtlichen,
              steuerlichen und buchhalterischen Aufgaben. Auch nach der Eintragung können Sie sich mit Fragen an mich
              wenden.
            </p>
            <ul className="grid w-full gap-x-8 gap-y-4 border-t border-border pt-6 text-left sm:grid-cols-2">
              {fullservice.map((item) => (
                <li key={item} className="flex items-center gap-2 font-heading text-[15px] text-foreground">
                  <ChevronRight className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#kontakt"
              className="group inline-flex h-[50px] items-center gap-3 self-start rounded-md bg-primary px-8 font-heading text-[15px] text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Vorhaben besprechen
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
