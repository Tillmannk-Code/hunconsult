'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { heroSlides } from '@/lib/content'
import { cn } from '@/lib/utils'

export function Hero() {
  const [index, setIndex] = useState(0)
  const count = heroSlides.length

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), 7000)
    return () => window.clearInterval(id)
  }, [count, index])

  return (
    <section id="top" aria-roledescription="Karussell" aria-label="Einführung" className="relative h-[100svh] min-h-[680px] overflow-hidden bg-ink">
      {heroSlides.map((slide, i) => (
        <div
          key={slide.image}
          className={cn('absolute inset-0 transition-opacity duration-1000', i === index ? 'opacity-100' : 'opacity-0')}
          aria-hidden={i !== index}
        >
          <Image
            src={slide.image}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={cn('object-cover transition-transform duration-[8000ms] ease-out', i === index ? 'scale-105' : 'scale-100')}
          />
          <div className="absolute inset-0 bg-ink/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/20 to-transparent" />
        </div>
      ))}

      <div className="site-container relative flex h-full flex-col justify-center pt-28 lg:pt-40">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.title}
            className={cn(
              'flex max-w-xl flex-col gap-6 transition-all duration-700',
              i === index ? 'relative translate-y-0 opacity-100' : 'pointer-events-none absolute translate-y-4 opacity-0',
            )}
            aria-hidden={i !== index}
          >
            <p className="text-[15px] uppercase tracking-wide text-ink-foreground/90 md:text-[17px]">{slide.eyebrow}</p>
            {i === 0 ? (
              <h1 className="text-balance font-heading text-[42px] font-semibold leading-[1.1] text-ink-foreground md:text-[56px]">
                {slide.title}
              </h1>
            ) : (
              <h2 className="text-balance font-heading text-[42px] font-semibold leading-[1.1] text-ink-foreground md:text-[56px]">
                {slide.title}
              </h2>
            )}
            <p className="text-pretty text-lg leading-relaxed text-ink-foreground/75">{slide.text}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a
                href="#kontakt"
                tabIndex={i === index ? 0 : -1}
                className="group inline-flex h-[55px] items-center gap-3 rounded-md bg-primary px-8 font-heading text-[16px] text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Vorhaben besprechen
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href="#ablauf"
                tabIndex={i === index ? 0 : -1}
                className="inline-flex h-[55px] items-center rounded-md border border-ink-foreground/30 bg-ink-foreground/5 px-8 font-heading text-[16px] text-ink-foreground backdrop-blur-sm transition-colors hover:bg-ink-foreground/15"
              >
                So starten wir
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-5 md:flex lg:right-[75px]">
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % count)}
          aria-label="Nächste Folie"
          className="flex size-[70px] items-center justify-center rounded-full bg-ink/80 text-ink-foreground transition-colors hover:bg-primary"
        >
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => (i - 1 + count) % count)}
          aria-label="Vorherige Folie"
          className="flex size-[70px] items-center justify-center rounded-full bg-ink/80 text-ink-foreground transition-colors hover:bg-primary"
        >
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Folie ${i + 1} anzeigen`}
            aria-current={i === index}
            className={cn('h-1 rounded-full transition-all', i === index ? 'w-10 bg-primary' : 'w-5 bg-ink-foreground/40')}
          />
        ))}
      </div>
    </section>
  )
}
