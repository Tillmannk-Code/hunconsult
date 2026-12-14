'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play } from 'lucide-react'
import { cn } from '@/lib/utils'

export function VimeoFacade({
  videoId,
  poster,
  title,
  className,
}: {
  videoId: string
  poster: string
  title: string
  className?: string
}) {
  const [active, setActive] = useState(false)

  if (active) {
    return (
      <div className={cn('relative aspect-[3/2] overflow-hidden rounded-[10px] bg-ink', className)}>
        <iframe
          src={`https://player.vimeo.com/video/${videoId}?autoplay=1&dnt=1`}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      className={cn('group relative block aspect-[3/2] w-full overflow-hidden rounded-[10px] bg-ink', className)}
      aria-label={`Video abspielen: ${title}`}
    >
      <Image
        src={poster}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-0 bg-ink/25" aria-hidden="true" />
      <span className="absolute bottom-6 right-6 flex size-16 items-center justify-center rounded-full bg-ink/85 text-ink-foreground transition-colors group-hover:bg-primary">
        <Play className="ml-1 size-6 fill-current" aria-hidden="true" />
      </span>
    </button>
  )
}
