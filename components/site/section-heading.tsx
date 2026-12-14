import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'light',
  className,
  as: Tag = 'h2',
}: {
  eyebrow?: string
  title: string
  intro?: string
  tone?: 'light' | 'dark'
  className?: string
  as?: 'h2' | 'h3'
}) {
  const dark = tone === 'dark'
  return (
    <div className={cn('reveal flex max-w-2xl flex-col gap-5', className)}>
      {eyebrow && (
        <p
          className={cn(
            'eyebrow flex items-center gap-3',
            dark ? 'text-primary-foreground/60' : 'text-muted-foreground',
          )}
        >
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag className="font-serif text-4xl font-light leading-[1.05] tracking-tight text-balance md:text-5xl">
        {title}
      </Tag>
      {intro && (
        <p
          className={cn(
            'text-lg leading-relaxed text-pretty',
            dark ? 'text-primary-foreground/70' : 'text-muted-foreground',
          )}
        >
          {intro}
        </p>
      )}
    </div>
  )
}
