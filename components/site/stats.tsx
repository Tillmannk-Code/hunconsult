import Image from 'next/image'
import { stats } from '@/lib/content'

export function Stats() {
  return (
    <section aria-labelledby="stats-title" className="relative isolate overflow-hidden text-primary-foreground">
      <Image
        src="/images/budapest-parlament-aerial.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary/75" />

      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-5 py-28 md:px-8 md:py-40">
        <div className="reveal flex flex-col gap-4">
          <p className="eyebrow flex items-center gap-3 text-primary-foreground/70">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Budapest · Kossuth Lajos tér
          </p>
          <h2 id="stats-title" className="font-serif text-5xl font-light tracking-tight md:text-7xl">
            Lernen wir uns kennen
          </h2>
        </div>

        <dl className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="reveal flex flex-col gap-3 border-t border-primary-foreground/30 pt-6">
              <dt className="order-2 text-sm leading-relaxed text-primary-foreground/75">{s.label}</dt>
              <dd className="order-1 flex items-baseline gap-2 font-serif font-light">
                <span className="text-6xl tabular-nums md:text-7xl">{s.value}</span>
                <span className="text-xl text-primary-foreground/70">{s.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
