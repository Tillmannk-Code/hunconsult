import Image from 'next/image'
import { Mail, Phone, Plus } from 'lucide-react'
import { contact, faqs } from '@/lib/content'
import { SectionHeading } from './section-heading'

export function Faq() {
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <SectionHeading
            eyebrow="FAQ"
            title="Häufige Fragen"
            intro="Hier finden Sie kurze Antworten zu Rechtsform, Kapital, Steuern und Begleitung."
          />

          <div className="reveal relative overflow-hidden rounded-sm bg-secondary">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
              <Image
                src="/images/norbert-peter.webp"
                alt="Porträt von Norbert Péter"
                fill
                sizes="(min-width: 1024px) 30vw, 80vw"
                className="object-contain object-bottom mix-blend-multiply"
              />
            </div>
            <div className="flex flex-col gap-2 border-t border-border bg-card p-6">
              <h3 className="font-serif text-xl font-light">Ein Ansprechpartner für den Gesamtzusammenhang</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Norbert Péter sorgt dafür, dass offene Punkte sichtbar bleiben und Zuständigkeiten nicht verschwimmen.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-7">
          <div className="border-t border-foreground">
            {faqs.map((f) => (
              <details key={f.q} className="reveal group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="font-serif text-xl font-light md:text-2xl">{f.q}</h3>
                  <Plus
                    className="size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-2xl pb-7 leading-relaxed text-muted-foreground text-pretty">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="reveal mt-10 flex flex-col gap-5 rounded-sm bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-1">
              <h3 className="font-serif text-2xl font-light">Weitere Fragen?</h3>
              <p className="text-sm text-primary-foreground/70">
                Rufen Sie mich an oder schreiben Sie mir. Wir besprechen Ihre Frage persönlich.
              </p>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <a href={contact.phoneHref} className="flex items-center gap-2 tabular-nums hover:underline">
                <Phone className="size-4 text-accent" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:underline">
                <Mail className="size-4 text-accent" aria-hidden="true" />
                {contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
