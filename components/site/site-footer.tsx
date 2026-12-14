import Image from 'next/image'
import { Bell, MoveRight } from 'lucide-react'
import { contact, footerInfo, footerServices, legalLinks } from '@/lib/content'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col gap-10 px-5 py-20 lg:border-r lg:border-ink-foreground/10 lg:px-[75px] lg:py-32">
          <Image src="/images/logo-light.png" alt="HUNCONSULT" width={153} height={55} className="h-12 w-auto self-start opacity-80" style={{ width: 'auto' }} />
          <p className="max-w-md text-[15px] leading-relaxed text-ink-foreground/60">
            Eine Eintragung allein ist noch kein Beleg für die praktische Betriebsfähigkeit einer Gesellschaft.
          </p>
          <div className="flex flex-col gap-5">
            <h2 className="font-heading text-xl font-medium">Kontakt</h2>
            <address className="flex flex-col gap-1 text-[15px] not-italic leading-relaxed text-ink-foreground/60">
              <span>{contact.company}</span>
              <span>{contact.street}</span>
              <span>
                {contact.city}, {contact.country}
              </span>
            </address>
            <a href={`mailto:${contact.email}`} className="text-[15px] text-ink-foreground/60 hover:text-ink-foreground">
              E-Mail: {contact.email}
            </a>
            <a href={contact.phoneHref} className="text-[15px] text-ink-foreground/60 hover:text-ink-foreground">
              Telefon: {contact.phoneDisplay}
            </a>
          </div>
          <div className="flex gap-6 text-sm text-ink-foreground/40">
            <a href={contact.whatsappHref} className="hover:text-ink-foreground">
              WhatsApp
            </a>
            <span>Signal</span>
            <span>Telegram</span>
          </div>
        </div>

        <div className="flex flex-col gap-14 border-t border-ink-foreground/10 px-5 py-20 lg:border-t-0 lg:px-[70px] lg:py-32">
          <div className="grid gap-12 sm:grid-cols-2">
            {[
              { title: 'Leistungen', links: footerServices },
              { title: 'Wichtige Informationen', links: footerInfo },
            ].map((col) => (
              <nav key={col.title} aria-label={col.title} className="flex flex-col gap-6">
                <h2 className="font-heading text-xl font-medium">{col.title}</h2>
                <ul className="flex flex-col gap-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-[15px] text-ink-foreground/60 transition-colors hover:text-ink-foreground">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <form action={`mailto:${contact.email}`} method="post" encType="text/plain" className="flex flex-col gap-6">
            <label htmlFor="newsletter" className="sr-only">
              E-Mail-Adresse für Neuigkeiten
            </label>
            <div className="relative">
              <input
                id="newsletter"
                name="newsletter"
                type="email"
                required
                placeholder="E-Mail-Adresse"
                className="h-[60px] w-full rounded-full bg-ink-foreground/[0.07] pl-8 pr-16 text-[15px] text-ink-foreground placeholder:text-ink-foreground/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              />
              <button
                type="submit"
                aria-label="Anmelden"
                className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <MoveRight className="size-4" aria-hidden="true" />
              </button>
            </div>
            <p className="flex items-center gap-4 text-[15px] text-ink-foreground/60">
              <span className="flex size-10 items-center justify-center rounded-full bg-ink-foreground/10">
                <Bell className="size-4" aria-hidden="true" />
              </span>
              So verpassen Sie keine Neuigkeit.
            </p>
          </form>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-ink-foreground/10 px-5 py-8 text-[15px] text-ink-foreground/50 md:flex-row md:items-center md:justify-between lg:px-[75px]">
        <p>
          Copyright © 2026 <span className="text-ink-foreground/80">{contact.company}</span> Alle Rechte vorbehalten.
        </p>
        <ul className="flex items-center gap-3">
          {legalLinks.map((l, i) => (
            <li key={l.label} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden="true">|</span>}
              <a href={l.href} className="hover:text-ink-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
