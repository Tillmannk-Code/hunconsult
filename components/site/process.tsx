import Image from 'next/image'
import { steps } from '@/lib/content'
import { SectionHeading } from './section-heading'

export function Process() {
  return (
    <section id="ablauf" className="bg-primary py-24 text-primary-foreground md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="reveal relative aspect-[4/5] overflow-hidden rounded-sm lg:sticky lg:top-28 lg:aspect-auto lg:h-[36rem]">
          <Image
            src="/images/beratung-gespraech.webp"
            alt="Erstgespräch mit Norbert Péter in einem Budapester Café"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[60%_center]"
          />
        </div>

        <div className="flex flex-col gap-14">
          <SectionHeading
            tone="dark"
            eyebrow="Ablauf"
            title="Vom ersten Gespräch zur eingetragenen Kft."
          />
          <ol className="flex flex-col">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="reveal grid grid-cols-[3.5rem_1fr] gap-4 border-t border-primary-foreground/15 py-8 last:border-b"
              >
                <span className="font-serif text-3xl font-light text-accent tabular-nums" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="font-serif text-2xl font-light md:text-3xl">{step.title}</h3>
                  <p className="leading-relaxed text-primary-foreground/70 text-pretty">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
