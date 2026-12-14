import Image from 'next/image'
import { pillars } from '@/lib/content'

export function Services() {
  return (
    <section id="leistungen" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal flex flex-col gap-6 lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-muted-foreground">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Leistungsumfang
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.05] tracking-tight text-balance md:text-5xl">
              Gründen, gut begleitet
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
              Sie überlegen, ob eine Kft. zu Ihrem Vorhaben passt? Erzählen Sie mir, was Sie in Ungarn planen.
              Gemeinsam klären wir, welche Fragen vor einer Gründung wichtig sind und welche nächsten Schritte sich
              daraus ergeben.
            </p>
          </div>

          <div className="reveal flex flex-col gap-6 lg:col-span-6 lg:col-start-7 lg:pt-14">
            <h3 className="font-serif text-2xl font-light md:text-3xl">Ihr Fullservice-Paket</h3>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              Wenn Sie sich für eine Gründung entscheiden, bereiten wir Ihre Kft. auf Deutsch vor und koordinieren die
              erforderlichen Schritte bei Anwalt, Bank und Behörden. Unabhängige Partner übernehmen die rechtlichen,
              steuerlichen und buchhalterischen Aufgaben. Auch nach der Eintragung können Sie sich mit Fragen an mich
              wenden.
            </p>
          </div>
        </div>

        <div className="reveal relative mt-16 aspect-[16/9] overflow-hidden rounded-sm md:aspect-[21/9]">
          <Image
            src="/images/kft-gruenden.webp"
            alt="Norbert Péter im persönlichen Beratungsgespräch mit einem Gründer"
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover object-[center_35%]"
          />
        </div>

        <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <li key={p.title} className="reveal flex flex-col gap-3 border-t border-foreground pt-6">
              <h3 className="text-base font-semibold">{p.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
