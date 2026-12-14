import Image from 'next/image'

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="flex flex-col">
      <div className="site-card relative overflow-hidden bg-ink text-ink-foreground">
        <Image src="/images/cta-bg.webp" alt="" fill sizes="100vw" className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-ink/75 to-ink/60" aria-hidden="true" />
        <div className="relative grid items-end gap-8 lg:grid-cols-[340px_1fr_auto] lg:items-center">
          <div className="relative mx-auto hidden h-[420px] w-[340px] self-end lg:block">
            <Image
              src="/images/norbert-cutout.webp"
              alt="Norbert Péter"
              fill
              sizes="340px"
              className="object-cover object-top"
            />
          </div>
          <div className="reveal flex max-w-xl flex-col gap-6 px-8 pt-16 lg:px-0 lg:py-16">
            <h2 id="cta-title" className="font-heading text-4xl font-medium md:text-[48px]">
              Bereit für den Anfang?
            </h2>
            <p className="text-[17px] leading-relaxed text-ink-foreground/70">
              Sie brauchen noch keinen fertigen Gründungsplan. Erzählen Sie mir von Ihrer Idee. Gemeinsam besprechen wir,
              womit wir beginnen.
            </p>
          </div>
          <div className="px-8 pb-16 lg:pb-0 lg:pr-7">
            <a
              href="#kontakt"
              className="reveal flex h-[90px] items-center justify-center rounded-full bg-primary px-12 font-heading text-[17px] text-primary-foreground transition-transform hover:scale-[1.03] lg:h-[168px] lg:w-[268px]"
            >
              Erstgespräch anfragen
            </a>
          </div>
        </div>
      </div>
      <p className="py-14 text-center font-heading text-[17px] text-foreground">Norbert Péter · HUNCONSULT Kft.</p>
    </section>
  )
}
