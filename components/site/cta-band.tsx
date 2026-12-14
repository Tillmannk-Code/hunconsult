import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <Image src="/images/architektur.webp" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-50" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-24 md:flex-row md:items-end md:justify-between md:px-8 md:py-28">
        <div className="reveal flex max-w-2xl flex-col gap-5">
          <h2 className="font-serif text-5xl font-light tracking-tight text-balance md:text-6xl">
            Bereit für den Anfang?
          </h2>
          <p className="text-lg leading-relaxed text-primary-foreground/75 text-pretty">
            Sie brauchen noch keinen fertigen Gründungsplan. Erzählen Sie mir von Ihrer Idee. Gemeinsam besprechen wir,
            womit wir beginnen.
          </p>
          <p className="font-serif text-lg italic text-primary-foreground/60">Norbert Péter · HUNCONSULT Kft.</p>
        </div>
        <a
          href="#kontakt"
          className="reveal group inline-flex shrink-0 items-center gap-2 self-start rounded-sm bg-accent px-7 py-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 md:self-auto"
        >
          Nachricht schreiben
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
