import Image from 'next/image'
import { useCases } from '@/lib/content'

export function KftExplained() {
  return (
    <section id="kft" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="reveal relative aspect-[3/4] overflow-hidden rounded-sm lg:col-span-5">
            <Image
              src="/images/budapest-parlament-kuppel.webp"
              alt="Die Kuppel des ungarischen Parlaments in Budapest"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center gap-14 lg:col-span-6 lg:col-start-7">
            <article className="reveal flex flex-col gap-5">
              <p className="eyebrow flex items-center gap-3 text-muted-foreground">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                Korlátolt Felelősségű Társaság
              </p>
              <h2 className="font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-5xl">
                Die Kft. kurz erklärt
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
                Die Kft. ist mit der deutschen GmbH vergleichbar, folgt aber ungarischem Recht. Das Stammkapital beträgt
                mindestens 3 Millionen Forint. Ein zugelassener ungarischer Rechtsanwalt erstellt die
                Gesellschaftsunterlagen und reicht sie ein.
              </p>
            </article>

            <article className="reveal flex flex-col gap-5 rounded-sm bg-card p-8 shadow-[0_1px_0_var(--border)] ring-1 ring-border md:p-10">
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-6xl font-light text-accent">9 %</span>
                <h3 className="font-serif text-2xl font-light md:text-3xl">Steuern verständlich</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground text-pretty">
                Die 9 % Körperschaftsteuer sind ein möglicher Standortaspekt. Allein daraus lässt sich noch nicht
                ableiten, ob eine ungarische Gesellschaft zu Ihrem Vorhaben passt. Welche Steuern und Pflichten für
                Ihre konkrete Tätigkeit gelten, klären die zuständigen Partner-Steuerberater.
              </p>
            </article>
          </div>
        </div>

        <ul className="mt-24 grid gap-px overflow-hidden rounded-sm bg-border ring-1 ring-border md:grid-cols-3">
          {useCases.map((u) => (
            <li key={u.title} className="reveal flex flex-col gap-4 bg-background p-8 md:p-10">
              <h3 className="font-serif text-3xl font-light">{u.title}</h3>
              <p className="leading-relaxed text-muted-foreground text-pretty">{u.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
