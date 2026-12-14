import Image from 'next/image'
import { contact, footerColumns } from '@/lib/content'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Image
              src="/images/logo-light.png"
              alt="HUNconsult – gründen | begleiten | anleiten"
              width={1880}
              height={600}
              className="h-12 w-auto self-start"
            />
            <p className="max-w-xs leading-relaxed text-primary-foreground/65">
              Deutschsprachig durch die nächsten Schritte – von der Gründung bis zum laufenden Betrieb.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-2 text-sm">
              <div className="flex flex-col gap-2">
                <p className="eyebrow text-primary-foreground/50">Sitz / Székhely</p>
                <address className="not-italic leading-relaxed text-primary-foreground/80">
                  {contact.company}
                  <br />
                  {contact.street}
                  <br />
                  {contact.city}, {contact.country}
                </address>
              </div>
              <div className="flex flex-col gap-2">
                <p className="eyebrow text-primary-foreground/50">Kontakt / Kapcsolat</p>
                <a href={contact.phoneHref} className="tabular-nums text-primary-foreground/80 hover:text-primary-foreground">
                  {contact.phoneDisplay}
                </a>
                <a href={`mailto:${contact.email}`} className="text-primary-foreground/80 hover:text-primary-foreground">
                  {contact.email}
                </a>
              </div>
            </div>
          </div>

          <nav aria-label="Fußzeilennavigation" className="grid gap-10 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
            {footerColumns.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <p className="eyebrow text-primary-foreground/50">{col.title}</p>
                <ul className="flex flex-col gap-2.5 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-primary-foreground/15 pt-8 text-xs text-primary-foreground/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} HUNCONSULT Kft. · Norbert Péter</p>
          <p>Gründen · Begleiten · Anleiten</p>
        </div>
      </div>
    </footer>
  )
}
