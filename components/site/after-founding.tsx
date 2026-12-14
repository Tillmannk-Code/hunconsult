import { Check, Coins, PackageOpen, Target } from 'lucide-react'
import { afterFounding, useCases } from '@/lib/content'
import { VimeoFacade } from './vimeo-facade'

const icons = [Target, PackageOpen, Coins]

export function AfterFounding() {
  return (
    <section aria-labelledby="steuern-title" className="site-card py-20 lg:py-28">
      <div className="site-container flex flex-col gap-16">
        <div className="reveal mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 id="steuern-title" className="font-heading text-4xl font-medium md:text-[48px]">
            Steuern verständlich
          </h2>
          <p className="text-pretty text-[17px] leading-relaxed text-muted-foreground">
            Die 9 % Körperschaftsteuer sind ein möglicher Standortaspekt. Allein daraus lässt sich noch nicht ableiten,
            ob eine ungarische Gesellschaft zu Ihrem Vorhaben passt. Welche Steuern und Pflichten für Ihre konkrete
            Tätigkeit gelten, klären die zuständigen Partner-Steuerberater.
          </p>
        </div>

        <hr className="border-border" />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <VimeoFacade
              videoId="1228749683"
              poster="/images/budapest-parlament-aerial-2.webp"
              title="HUNCONSULT – Nach der Gründung"
            />
          </div>
          <div className="reveal flex flex-col items-start gap-6">
            <span className="eyebrow-pill">Wir bleiben erreichbar</span>
            <h3 className="font-heading text-3xl font-medium md:text-[44px]">Nach der Gründung</h3>
            <p className="text-[17px] leading-relaxed text-muted-foreground">
              Auch nach der Eintragung können Sie sich bei mir melden. Wir besprechen die nächsten Schritte, wenn sich in
              Ihrer Gesellschaft etwas verändert oder eine Frage offen bleibt.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground/80">
              Das Video wird erst nach einem Klick auf die Vorschau von Vimeo geladen. Mit diesem Klick wird eine
              Verbindung zu Vimeo hergestellt.
            </p>
            <ul className="flex flex-col gap-3">
              {afterFounding.map((item) => (
                <li key={item} className="flex items-start gap-3 font-heading text-[16px] text-foreground">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-12 border-t border-border pt-16 md:grid-cols-3">
          {useCases.map((u, i) => {
            const Icon = icons[i]
            return (
              <div key={u.title} className="reveal flex gap-6">
                <span className="flex size-[74px] shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <Icon className="size-7" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-4">
                  <h3 className="font-heading text-[22px] font-medium">{u.title}</h3>
                  <p className="text-[17px] leading-relaxed text-muted-foreground">{u.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
