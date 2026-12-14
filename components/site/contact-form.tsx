'use client'

import { useState, type FormEvent } from 'react'
import { SendHorizontal } from 'lucide-react'
import { contact, contactTopics } from '@/lib/content'

const fieldClass =
  'h-[50px] w-full rounded-sm border border-transparent bg-ink-foreground/[0.07] px-5 text-[15px] text-ink-foreground placeholder:text-ink-foreground/55 focus:border-ink-foreground/30 focus:outline-none'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const topic = String(data.get('topic') ?? '')
    const body = [
      `Name: ${data.get('name')}`,
      `E-Mail: ${data.get('email')}`,
      `Telefon: ${data.get('phone') || '–'}`,
      `Worum geht es: ${contactTopics.includes(topic) ? topic : '–'}`,
      '',
      String(data.get('message') ?? ''),
    ].join('\n')
    const subject = `Erstgespräch – ${data.get('name')}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label htmlFor="cf-name" className="sr-only">
        Ihr Name
      </label>
      <input id="cf-name" name="name" required autoComplete="name" maxLength={120} placeholder="Ihr Name*" className={fieldClass} />
      <label htmlFor="cf-email" className="sr-only">
        Ihre E-Mail-Adresse
      </label>
      <input
        id="cf-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        maxLength={160}
        placeholder="Ihre E-Mail-Adresse*"
        className={fieldClass}
      />
      <label htmlFor="cf-phone" className="sr-only">
        Telefon (optional)
      </label>
      <input id="cf-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Telefon (optional)" className={fieldClass} />
      <label htmlFor="cf-topic" className="sr-only">
        Worum geht es?
      </label>
      <select id="cf-topic" name="topic" required defaultValue="" className={`${fieldClass} [&>option]:text-foreground`}>
        <option value="" disabled>
          Worum geht es?*
        </option>
        {contactTopics.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <label htmlFor="cf-message" className="sr-only">
        Ihre Nachricht
      </label>
      <textarea
        id="cf-message"
        name="message"
        required
        rows={4}
        maxLength={3000}
        placeholder="Ihre Nachricht*"
        className={`${fieldClass} h-auto resize-none py-4`}
      />
      <label className="flex items-start gap-3 text-[13px] leading-relaxed text-ink-foreground/60">
        <input type="checkbox" required className="mt-1 size-4 accent-primary" />
        <span>
          Ich habe die{' '}
          <a href="https://hunconsult.com/datenschutz/" className="underline underline-offset-2 hover:text-ink-foreground">
            Datenschutzerklärung
          </a>{' '}
          gelesen und stimme der Verarbeitung meiner Angaben zu.
        </span>
      </label>
      <button
        type="submit"
        className="mt-2 flex h-[55px] items-center justify-center gap-3 rounded-sm bg-primary font-heading text-[15px] text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Erstgespräch anfragen
        <SendHorizontal className="size-4" aria-hidden="true" />
      </button>
      {sent && (
        <p role="status" className="text-sm text-ink-foreground/70">
          Ihr E-Mail-Programm wurde geöffnet. Falls nicht, schreiben Sie direkt an {contact.email}.
        </p>
      )}
    </form>
  )
}
