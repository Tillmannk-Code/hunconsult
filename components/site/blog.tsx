import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { posts } from '@/lib/content'
import { SectionHeading } from './section-heading'

export function Blog() {
  return (
    <section id="hunblog" className="border-t border-border bg-card py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="HUNBLOG"
            title="Fachbeiträge zur Firmengründung in Ungarn"
            intro="Praxisnahe Beiträge zu einzelnen Fragen rund um Kft., Bank und Betrieb in Ungarn."
          />
          <a
            href="https://hunconsult.com/hunblog/"
            className="reveal inline-flex shrink-0 items-center gap-2 border-b border-foreground pb-1 text-sm font-medium hover:text-accent"
          >
            Alle Beiträge
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.href} className="reveal">
              <a href={post.href} className="group flex flex-col gap-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-muted">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <p className="eyebrow text-accent">{post.category}</p>
                  <h3 className="font-serif text-xl font-light leading-snug text-balance group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 md:text-2xl">
                    {post.title}
                  </h3>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
