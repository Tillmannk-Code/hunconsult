import Image from 'next/image'
import { FileText, MapPin, Minus, Phone, Plus } from 'lucide-react'
import { contact, faqs } from '@/lib/content'

function Underline() {
  return (
    <div className="flex w-60" aria-hidden="true">
      <span className="h-[3px] w-[105px] bg-primary" />
      <span className="mt-px h-px flex-1 bg-border" />
    </div>
  )
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="site-card py-20 lg:py-28">
      <div className="site-container grid gap-12 lg:grid-cols-[1fr_447px] lg:gap-16">
        <div className="flex flex-col gap-16">
          <div className="reveal flex flex-col gap-6">
            <h2 id="faq-title" className="font-heading text-4xl font-medium md:text-[48px]">
              Häufige Fragen
            </h2>
            <p className="text-[17px] text-muted-foreground">
              Hier finden Sie kurze Antworten zu Rechtsform, Kapital, Steuern und Begleitung.
            </p>
            <Underline />
          </div>

          <div className="reveal flex flex-col">
            {faqs.map((f, i) => (
              <details key={f.q} className="group border-b border-border" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-heading text-[20px] font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-5 shrink-0 group-open:hidden" aria-hidden="true" />
                  <Minus className="hidden size-5 shrink-0 text-primary group-open:block" aria-hidden="true" />
                </summary>
                <p className="max-w-3xl pb-7 text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="reveal flex flex-col gap-6">
            <h3 className="font-heading text-4xl font-medium md:text-[44px]">Weitere Fragen?</h3>
            <p className="text-[17px] text-muted-foreground">
              Rufen Sie mich an oder schreiben Sie mir. Wir besprechen Ihre Frage persönlich.
            </p>
            <Underline />
          </div>
        </div>

        <aside className="reveal relative self-start overflow-hidden rounded-[10px] bg-ink text-ink-foreground lg:sticky lg:top-28">
          <div className="absolute inset-0" aria-hidden="true">
            <Image src="/images/faq-card-bg.webp" alt="" fill sizes="447px" className="object-cover opacity-30" />
          </div>
          <div className="relative flex flex-col gap-8 p-10">
            <div className="flex flex-col gap-4 border-b border-ink-foreground/15 pb-8">
              <h3 className="font-heading text-[28px] font-medium leading-tight">Sprechen wir miteinander</h3>
              <p className="text-[16px] leading-relaxed text-ink-foreground/65">
                Erzählen Sie mir, was Sie planen und wann Sie beginnen möchten.
              </p>
            </div>
            <ul className="flex flex-col gap-8">
              <li className="flex gap-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink-foreground/10">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2">
                  <p className="font-heading text-lg">Sitz / Székhely</p>
                  <p className="text-[15px] text-ink-foreground/65">
                    {contact.city}, {contact.street}
                  </p>
                </div>
              </li>
              <li className="flex gap-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink-foreground/10">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2">
                  <p className="font-heading text-lg">Kontakt / Kapcsolat</p>
                  <a href={contact.phoneHref} className="text-[15px] text-ink-foreground/65 hover:text-ink-foreground">
                    Telefon: {contact.phoneDisplay}
                  </a>
                  <a href={`mailto:${contact.email}`} className="text-[15px] text-ink-foreground/65 hover:text-ink-foreground">
                    E-Mail: {contact.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink-foreground/10">
                  <FileText className="size-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2">
                  <p className="font-heading text-lg">Erstgespräch</p>
                  <p className="text-[15px] leading-relaxed text-ink-foreground/65">
                    Deutschsprachig durch die nächsten Schritte – von der Gründung bis zum laufenden Betrieb.
                  </p>
                </div>
              </li>
            </ul>
            <a
              href="#kontakt"
              className="flex h-[50px] items-center justify-center rounded-full bg-primary font-heading text-[15px] text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Erstgespräch anfragen
            </a>
          </div>
        </aside>
      </div>
    </section>
  )
}
