'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, ShieldCheck, Star } from 'lucide-react'
import { testimonials } from '@/lib/content'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const t = testimonials[index]
  const count = testimonials.length

  return (
    <section id="referenzen" aria-labelledby="ref-title" className="site-card relative overflow-hidden bg-ink text-ink-foreground">
      <Image src="/images/testimonial-bg.webp" alt="" fill sizes="100vw" className="object-cover opacity-45 grayscale" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" aria-hidden="true" />

      <div className="site-container relative grid gap-12 py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:py-28">
        <div className="reveal flex max-w-3xl flex-col gap-8">
          <h2 id="ref-title" className="font-heading text-4xl font-medium md:text-[48px]">
            Kunden sagten …
          </h2>
          <blockquote key={index} className="min-h-[9rem] animate-[rise_0.6s_ease-out]">
            <p className="text-pretty font-heading text-xl leading-relaxed text-ink-foreground/85 md:text-[22px]">
              {t.quote}
            </p>
          </blockquote>
          <hr className="max-w-md border-ink-foreground/15" />
          <div className="flex flex-wrap items-center justify-between gap-6 sm:max-w-xl">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-4">
                <p className="font-heading text-lg">{t.name}</p>
                <div className="flex gap-0.5 text-ink-foreground/80" role="img" aria-label="5 von 5 Sternen">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
              </div>
              {t.role && <p className="text-sm text-ink-foreground/50">{t.role}</p>}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIndex((i) => (i - 1 + count) % count)}
                aria-label="Vorherige Stimme"
                className="flex size-[60px] items-center justify-center rounded-full border border-ink-foreground/20 transition-colors hover:border-primary hover:bg-primary"
              >
                <ArrowLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % count)}
                aria-label="Nächste Stimme"
                className="flex size-[60px] items-center justify-center rounded-full border border-ink-foreground/20 transition-colors hover:border-primary hover:bg-primary"
              >
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
              <span className="ml-2 font-heading text-sm text-ink-foreground/50" aria-live="polite">
                {index + 1} / {count}
              </span>
            </div>
          </div>
        </div>

        <div className="reveal flex w-full max-w-[216px] flex-col items-center gap-4 rounded-[10px] bg-card px-6 py-10 text-center text-card-foreground">
          <ShieldCheck className="size-10 fill-secondary text-card" aria-hidden="true" />
          <p className="font-heading text-[72px] font-medium leading-none">
            100<span className="align-top text-3xl">%</span>
          </p>
          <p className="text-[16px] leading-snug text-muted-foreground">Auch nach der Gründung persönlich erreichbar</p>
        </div>
      </div>
    </section>
  )
}
