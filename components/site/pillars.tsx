import { Briefcase, MessageSquareText, Route, UserRoundCog } from 'lucide-react'
import { pillars } from '@/lib/content'
import { TopicSearch } from './topic-search'

const icons = [UserRoundCog, MessageSquareText, Route, Briefcase]

export function Pillars() {
  return (
    <section aria-labelledby="pillars-title" className="site-card overflow-hidden">
      <h2 id="pillars-title" className="sr-only">
        Was die Begleitung ausmacht
      </h2>
      <div className="site-container py-10">
        <TopicSearch />
      </div>
      <div className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => {
          const Icon = icons[i]
          return (
            <div
              key={p.title}
              className="reveal flex flex-col items-center gap-4 border-border px-8 py-14 text-center sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0"
            >
              <span className="flex size-[90px] items-center justify-center rounded-full bg-muted text-foreground">
                <Icon className="size-7" aria-hidden="true" />
              </span>
              <h3 className="mt-3 font-heading text-[24px]">{p.title}</h3>
              <p className="flex-1 text-pretty text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
              <a
                href="#kontakt"
                className="mt-6 inline-flex h-[50px] w-full max-w-[254px] items-center justify-center rounded-md bg-secondary font-heading text-[16px] text-secondary-foreground transition-colors hover:bg-primary"
              >
                Schritt besprechen
              </a>
            </div>
          )
        })}
      </div>
    </section>
  )
}
