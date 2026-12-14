import Image from 'next/image'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { contact } from '@/lib/content'

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-primary text-primary-foreground">
      <Image
        src="/images/hero-norbert-peter.jpg"
        alt="Norbert Péter, Gründer von HUNCONSULT, an einer Steinwand in Budapest"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[72%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/80 to-primary/10"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-primary to-transparent" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-12 pt-32 md:px-8 md:pb-16">
        <div className="hero-in flex max-w-2xl flex-col gap-6">
          <p className="eyebrow flex items-center gap-3 text-primary-foreground/70">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            Norbert Péter und HUNCONSULT
          </p>
          <h1 className="font-serif text-6xl font-light leading-[0.95] tracking-tight text-balance md:text-8xl">
            Kft. <em className="italic">in Ungarn</em> gründen
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-primary-foreground/85 text-pretty md:text-xl">
            Ihr Gründungspaket mit persönlicher Begleitung auf Deutsch.
          </p>
          <p className="max-w-lg leading-relaxed text-primary-foreground/65">
            Ich bin Norbert Péter. Ihr Ansprechpartner – auch nach der Gründung.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#kontakt"
              className="group inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Vorhaben besprechen
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href="#ablauf"
              className="inline-flex items-center gap-2 rounded-sm border border-primary-foreground/30 px-6 py-3.5 text-sm font-medium transition-colors hover:bg-primary-foreground/10"
            >
              So starten wir
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-4 border-t border-primary-foreground/15 pt-6 text-sm text-primary-foreground/75 sm:grid-cols-3">
          <a href={contact.phoneHref} className="flex items-center gap-3 hover:text-primary-foreground">
            <Phone className="size-4 text-accent" aria-hidden="true" />
            <span>
              <span className="sr-only">Telefon: </span>
              <span className="tabular-nums">{contact.phoneDisplay}</span>
            </span>
          </a>
          <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:text-primary-foreground">
            <Mail className="size-4 text-accent" aria-hidden="true" />
            <span>
              <span className="sr-only">E-Mail: </span>
              {contact.email}
            </span>
          </a>
          <p className="sm:text-right">Deutschland · Österreich · Schweiz → Ungarn</p>
        </div>
      </div>
    </section>
  )
}
