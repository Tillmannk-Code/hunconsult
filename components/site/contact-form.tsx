'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { contact } from '@/lib/content'

const fieldClass =
  'w-full rounded-sm border border-input bg-background px-4 py-3 text-[15px] text-foreground placeholder:text-muted-foreground/70 focus:border-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/40'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const body = [
      `Name: ${data.get('name')}`,
      `E-Mail: ${data.get('email')}`,
      `Telefon: ${data.get('phone') || '–'}`,
      `Beteiligte: ${data.get('partners')}`,
      `Start: ${data.get('start')}`,
      '',
      String(data.get('message') ?? ''),
    ].join('\n')
    const subject = `Anfrage Kft.-Gründung – ${data.get('name')}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <input id="name" name="name" required autoComplete="name" maxLength={120} className={fieldClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium">
            E-Mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={160}
            className={fieldClass}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="phone" className="text-sm font-medium">
          Telefon <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className={fieldClass} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="partners" className="text-sm font-medium">
            Gründen Sie allein oder mit weiteren Beteiligten?
          </label>
          <select id="partners" name="partners" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Bitte wählen
            </option>
            <option>Allein</option>
            <option>Mit weiteren Beteiligten</option>
            <option>Noch offen</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="start" className="text-sm font-medium">
            Wann möchten Sie beginnen?
          </label>
          <select id="start" name="start" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Bitte wählen
            </option>
            <option>So bald wie möglich</option>
            <option>In den nächsten Monaten</option>
            <option>Noch offen</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          Ihr Vorhaben
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={4000}
          placeholder="Beschreiben Sie mir Ihre Tätigkeit und was Sie in Ungarn aufbauen möchten."
          className={`${fieldClass} resize-y leading-relaxed`}
        />
      </div>
      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {sent
            ? 'Ihr E-Mail-Programm wurde geöffnet – bitte senden Sie die Nachricht dort ab.'
            : 'Ich melde mich persönlich bei Ihnen zurück.'}
        </p>
        <button
          type="submit"
          className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Nachricht senden
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}
