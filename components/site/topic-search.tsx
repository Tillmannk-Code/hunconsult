'use client'

import { type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { searchTopics } from '@/lib/content'

export function TopicSearch() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const href = new FormData(e.currentTarget).get('topic')
    if (typeof href === 'string' && searchTopics.some((t) => t.href === href)) {
      window.location.href = href
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-stretch gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
    >
      <label htmlFor="topic" className="font-heading text-2xl text-foreground md:text-[28px]">
        Welche Information suchen Sie?
      </label>
      <div className="flex flex-col gap-3 rounded-md border border-border p-2.5 sm:flex-row lg:min-w-[620px]">
        <select
          id="topic"
          name="topic"
          className="h-[48px] flex-1 rounded-md bg-muted px-4 text-[16px] text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          defaultValue={searchTopics[0].href}
        >
          {searchTopics.map((t) => (
            <option key={t.href} value={t.href}>
              {t.label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="group inline-flex h-[48px] items-center justify-center gap-3 rounded-md bg-primary px-7 font-heading text-[15px] text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Beitrag suchen
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}
