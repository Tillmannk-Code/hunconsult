import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { contact } from '@/lib/content'
import { ContactForm } from './contact-form'

export function Contact() {
  return (
    <section id="kontakt" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="reveal flex flex-col gap-8 lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-muted-foreground">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Kontakt
          </p>
          <h2 className="font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-5xl">
            Sprechen wir miteinander
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            Erzählen Sie mir, was Sie planen und wann Sie beginnen möchten.
          </p>

          <ul className="flex flex-col border-t border-border">
            <li>
              <a href={contact.phoneHref} className="flex items-center gap-4 border-b border-border py-5 hover:text-accent">
                <Phone className="size-5 text-accent" aria-hidden="true" />
                <span className="flex flex-col">
                  <span className="eyebrow text-muted-foreground">Telefon</span>
                  <span className="tabular-nums">{contact.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-4 border-b border-border py-5 hover:text-accent">
                <Mail className="size-5 text-accent" aria-hidden="true" />
                <span className="flex flex-col">
                  <span className="eyebrow text-muted-foreground">E-Mail</span>
                  <span>{contact.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 border-b border-border py-5 hover:text-accent"
              >
                <MessageCircle className="size-5 text-accent" aria-hidden="true" />
                <span className="flex flex-col">
                  <span className="eyebrow text-muted-foreground">WhatsApp</span>
                  <span className="tabular-nums">{contact.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-4 border-b border-border py-5">
              <MapPin className="size-5 text-accent" aria-hidden="true" />
              <address className="flex flex-col not-italic">
                <span className="eyebrow text-muted-foreground">Sitz / Székhely</span>
                <span>
                  {contact.city}, {contact.street}
                </span>
              </address>
            </li>
          </ul>
          <p className="text-sm text-muted-foreground">Ihre Fragen können Sie mir auf Deutsch stellen.</p>
        </div>

        <div className="reveal flex flex-col gap-8 rounded-sm bg-card p-7 ring-1 ring-border md:p-12 lg:col-span-7">
          <div className="flex flex-col gap-3">
            <h3 className="font-serif text-3xl font-light md:text-4xl">Was haben Sie vor?</h3>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              Eine kurze Nachricht genügt für den Anfang. Beschreiben Sie mir Ihre Tätigkeit und was Sie in Ungarn
              aufbauen möchten.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
