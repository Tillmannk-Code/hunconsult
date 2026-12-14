import Image from 'next/image'
import { Check, MoveDown } from 'lucide-react'
import { ContactForm } from './contact-form'

const questions = [
  'Welche Tätigkeit planen Sie?',
  'Gründen Sie allein oder mit weiteren Beteiligten?',
  'Wann möchten Sie beginnen?',
]

export function Contact() {
  return (
    <section id="kontakt" aria-labelledby="kontakt-title" className="site-card py-16 lg:py-[70px]">
      <div className="site-container grid gap-12 lg:grid-cols-[1fr_516px] lg:items-center lg:gap-4">
        <div className="reveal flex flex-col gap-8 lg:pr-12">
          <h2 id="kontakt-title" className="font-heading text-4xl font-medium md:text-[48px]">
            Ihr erster Kontakt
          </h2>
          <hr className="border-border" />
          <h3 className="font-heading text-[26px] font-medium">Was haben Sie vor?</h3>
          <p className="max-w-xl text-[17px] leading-relaxed text-muted-foreground">
            Eine kurze Nachricht genügt für den Anfang. Beschreiben Sie mir Ihre Tätigkeit und was Sie in Ungarn
            aufbauen möchten.
          </p>
          <ul className="flex flex-col gap-4">
            {questions.map((q) => (
              <li key={q} className="flex items-center gap-3 font-heading text-[17px] text-foreground">
                <Check className="size-5 shrink-0 text-primary" aria-hidden="true" />
                {q}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-5 rounded-[10px] bg-background p-5">
            <Image
              src="/images/norbert-cutout.webp"
              alt="Norbert Péter"
              width={72}
              height={72}
              className="size-[72px] shrink-0 rounded-full bg-card object-cover object-top"
            />
            <div className="flex flex-col gap-1">
              <p className="font-heading text-[17px] text-foreground">Ich melde mich persönlich bei Ihnen zurück.</p>
              <p className="text-[15px] text-muted-foreground">Ihre Fragen können Sie mir auf Deutsch stellen.</p>
            </div>
          </div>
        </div>

        <div className="reveal relative overflow-hidden rounded-[10px] bg-ink text-ink-foreground">
          <Image src="/images/contact-card-bg.webp" alt="" fill sizes="516px" className="object-cover opacity-35" />
          <div className="relative flex flex-col gap-6 px-8 py-12">
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="font-heading text-[26px] font-medium">Erstgespräch anfragen</p>
              <MoveDown className="size-7 text-ink-foreground/70" aria-hidden="true" />
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
