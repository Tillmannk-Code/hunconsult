'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ChevronDown, Mail, Menu, MoveRight, Phone, Search, X } from 'lucide-react'
import { blogHref, contact, megaNav, tagline } from '@/lib/content'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const dark = scrolled

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'px-0 pt-0' : 'px-[15px] pt-[15px] lg:pt-[23px]',
      )}
    >
      <div
        className={cn(
          'hidden items-center justify-between overflow-hidden rounded-t-[10px] bg-secondary px-7 text-sm text-secondary-foreground transition-all duration-500 lg:flex',
          scrolled ? 'h-0 opacity-0' : 'h-[68px] opacity-100',
        )}
      >
        <p className="flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-secondary-foreground" aria-hidden="true" />
          {tagline}
        </p>
        <div className="flex items-center gap-8 text-secondary-foreground/85">
          <a href={contact.phoneHref} className="flex items-center gap-3 transition-colors hover:text-secondary-foreground">
            <Phone className="size-5" aria-hidden="true" />
            Telefon: {contact.phoneDisplay}
          </a>
          <span className="h-8 w-px rotate-[20deg] bg-secondary-foreground/25" aria-hidden="true" />
          <a href={`mailto:${contact.email}`} className="flex items-center gap-3 transition-colors hover:text-secondary-foreground">
            <Mail className="size-5" aria-hidden="true" />
            E-Mail: {contact.email}
          </a>
        </div>
      </div>

      <div
        className={cn(
          'flex items-center justify-between gap-6 px-4 transition-all duration-500 lg:px-4',
          scrolled
            ? 'h-[90px] rounded-none bg-ink/55 backdrop-blur-md'
            : 'h-[84px] rounded-[10px] bg-card lg:h-[100px] lg:rounded-t-none',
        )}
      >
        <div className="flex items-center gap-10">
          <a href="#top" className="shrink-0" aria-label="HUNCONSULT Startseite">
            <Image
              src={dark ? '/images/logo-light.png' : '/images/logo-dark.png'}
              alt="HUNCONSULT – gründen, begleiten, anleiten"
              width={150}
              height={54}
              className="h-11 w-auto lg:h-12"
              priority
            />
          </a>

          <nav aria-label="Hauptnavigation" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {megaNav.map((item) => (
                <li key={item.label} className="group relative">
                  <button
                    type="button"
                    className={cn(
                      'flex items-center gap-2 py-8 font-heading text-[17px] transition-colors',
                      dark ? 'text-ink-foreground/90 hover:text-ink-foreground' : 'text-foreground hover:text-primary',
                    )}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
                  </button>
                  <div className="invisible absolute left-0 top-full min-w-60 translate-y-2 rounded-md bg-ink p-6 opacity-0 shadow-2xl transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <ul className="flex flex-col gap-4">
                      {item.links.map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            className="whitespace-nowrap text-[15px] text-ink-foreground/70 transition-colors hover:text-ink-foreground"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
              <li>
                <a
                  href={blogHref}
                  className={cn(
                    'font-heading text-[17px] transition-colors',
                    dark ? 'text-ink-foreground/90 hover:text-ink-foreground' : 'text-foreground hover:text-primary',
                  )}
                >
                  HUNBLOG
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#kontakt"
            className={cn(
              'hidden h-[55px] items-center gap-3 bg-primary px-4 font-heading text-[15px] text-primary-foreground transition-all duration-500 hover:bg-primary/90 md:flex',
              scrolled ? 'rounded-full px-5' : 'rounded-md',
            )}
          >
            Erstgespräch anfragen
            <MoveRight className="size-5" aria-hidden="true" />
          </a>
          <a
            href="https://hunconsult.com/?s="
            aria-label="Website durchsuchen"
            className={cn(
              'hidden size-[55px] items-center justify-center rounded-full border transition-colors md:flex',
              dark
                ? 'border-ink-foreground/25 text-ink-foreground hover:bg-ink-foreground/10'
                : 'border-border text-foreground hover:bg-muted',
            )}
          >
            <Search className="size-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            className={cn(
              'flex size-12 items-center justify-center rounded-full border lg:hidden',
              dark ? 'border-ink-foreground/25 text-ink-foreground' : 'border-border text-foreground',
            )}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="mx-[15px] mt-2 max-h-[75svh] overflow-y-auto rounded-[10px] bg-ink p-6 text-ink-foreground lg:hidden">
          <div className="flex flex-col gap-6">
            {megaNav.map((item) => (
              <div key={item.label} className="flex flex-col gap-3">
                <p className="font-heading text-lg">{item.label}</p>
                <ul className="flex flex-col gap-2">
                  {item.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-sm text-ink-foreground/70" onClick={() => setOpen(false)}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <a href={blogHref} className="font-heading text-lg">
              HUNBLOG
            </a>
            <a
              href="#kontakt"
              onClick={() => setOpen(false)}
              className="flex h-[52px] items-center justify-center gap-3 rounded-md bg-primary font-heading text-primary-foreground"
            >
              Erstgespräch anfragen
              <MoveRight className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
