'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { contact, navigation } from '@/lib/content'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        solid
          ? 'border-b border-border bg-background/95 text-foreground backdrop-blur'
          : 'bg-transparent text-primary-foreground',
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="#top" className="shrink-0" aria-label="HUNCONSULT – zur Startseite">
          <Image
            src={solid ? '/images/logo-dark.png' : '/images/logo-light.png'}
            alt="HUNconsult – gründen | begleiten | anleiten"
            width={solid ? 1638 : 1880}
            height={600}
            priority
            className="h-10 w-auto md:h-11"
          />
        </a>

        <nav aria-label="Hauptnavigation" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium opacity-80 transition-opacity hover:opacity-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={contact.phoneHref}
            className="hidden items-center gap-2 text-sm font-medium tabular-nums opacity-90 hover:opacity-100 md:flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            {contact.phoneDisplay}
          </a>
          <a
            href="#kontakt"
            className="hidden rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 sm:inline-flex"
          >
            Gespräch anfragen
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-sm lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile Navigation" className="border-t border-border lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-3 font-serif text-xl"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="flex flex-col gap-3 pt-5">
              <a href={contact.phoneHref} className="flex items-center gap-2 text-sm font-medium">
                <Phone className="size-4" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
              <a
                href="#kontakt"
                onClick={() => setOpen(false)}
                className="rounded-sm bg-accent px-4 py-3 text-center text-sm font-medium text-accent-foreground"
              >
                Gespräch anfragen
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
