'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play } from 'lucide-react'

export function VimeoFacade({ videoId, poster, title }: { videoId: string; poster: string; title: string }) {
  const [active, setActive] = useState(false)

  if (active) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-sm bg-primary">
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
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={() => setActive(true)}
        className="group relative aspect-video w-full overflow-hidden rounded-sm bg-primary text-primary-foreground"
        aria-label={`Video abspielen: ${title}`}
      >
        <Image
          src={poster}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 bg-primary/30" aria-hidden="true" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-20 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform group-hover:scale-105">
            <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
          </span>
        </span>
      </button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Das Video wird erst nach einem Klick auf die Vorschau von Vimeo geladen. Mit diesem Klick wird eine Verbindung
        zu Vimeo hergestellt.
      </p>
    </div>
  )
}
