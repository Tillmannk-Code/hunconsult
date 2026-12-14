import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { steps } from '@/lib/content'

export function StartSteps() {
  const [intro, ...rest] = steps

  return (
    <section id="ablauf" className="site-card py-20 lg:py-28">
      <div className="site-container flex flex-col gap-14">
        <div className="reveal flex flex-col items-center gap-6 text-center">
          <span className="eyebrow-pill">Hunconsult</span>
          <h2 className="font-heading text-4xl font-medium md:text-[48px]">{intro.title}</h2>
        </div>

        <hr className="border-border" />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <div className="reveal flex flex-col gap-12">
            <p className="max-w-md font-heading text-[18px] leading-relaxed text-foreground">{intro.text}</p>
            <div className="grid gap-10 sm:grid-cols-2">
              {rest.map((s, i) => (
                <div key={s.title} className="flex flex-col gap-5">
                  <span className="font-heading text-sm font-medium tracking-[0.3em] text-primary">0{i + 1}</span>
                  <h3 className="font-heading text-[22px] font-medium">{s.title}</h3>
                  <p className="text-[17px] leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              ))}
            </div>
            <a
              href="https://hunconsult.com/ueber-norbert-peter-hunconsult/"
              className="group inline-flex h-[50px] items-center gap-3 self-start rounded-md bg-primary px-8 font-heading text-[15px] text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Arbeitsweise kennenlernen
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          <div className="reveal relative aspect-[630/555] overflow-hidden rounded-[10px]">
            <Image
              src="/images/handshake.webp"
              alt="Handschlag nach einem erfolgreichen Gespräch am Besprechungstisch"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
