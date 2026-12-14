import { testimonials } from '@/lib/content'
import { SectionHeading } from './section-heading'

export function Testimonials() {
  const [featured, ...rest] = testimonials
  return (
    <section id="referenzen" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Referenzen" title="Kunden sagten…" />

        <figure className="reveal mt-14 grid gap-8 border-y border-foreground py-12 md:grid-cols-12 md:py-16">
          <span aria-hidden="true" className="font-serif text-8xl leading-none text-accent md:col-span-1">
            {'“'}
          </span>
          <blockquote className="md:col-span-9">
            <p className="font-serif text-2xl font-light leading-snug text-balance md:text-4xl">{featured.quote}</p>
          </blockquote>
          <figcaption className="flex flex-col gap-1 md:col-span-2 md:justify-end">
            <span className="font-semibold">{featured.name}</span>
            {featured.role && <span className="text-sm text-muted-foreground">{featured.role}</span>}
          </figcaption>
        </figure>

        <div className="mt-12 columns-1 gap-6 md:columns-2 lg:columns-3">
          {rest.map((t) => (
            <figure
              key={t.name}
              className="reveal mb-6 flex break-inside-avoid flex-col gap-6 rounded-sm bg-card p-7 ring-1 ring-border"
            >
              <blockquote>
                <p className="leading-relaxed text-pretty">{t.quote}</p>
              </blockquote>
              <figcaption className="flex items-center justify-between gap-4 border-t border-border pt-4 text-sm">
                <span className="font-semibold">{t.name}</span>
                {t.role && <span className="text-right text-muted-foreground">{t.role}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
