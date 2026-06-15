"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight } from "lucide-react"

const navLinks = [
  { label: "WORK", href: "/work" },
  { label: "ABOUT", href: "/about" },
  { label: "PROCESS", href: "/process" },
  { label: "BLOG", href: "/blog" },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
      <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
        {navLinks.map((link) => {
          const active = pathname === link.href
          return (
            <Link
              key={link.label}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`text-xs font-medium tracking-widest transition-colors hover:text-foreground ${
                active ? "text-foreground" : "text-foreground/70"
              }`}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>

      <Link
        href="/"
        className="font-serif text-2xl tracking-[0.2em] text-foreground md:absolute md:left-1/2 md:-translate-x-1/2"
      >
        SIP MEDIA
      </Link>

      <Link
        href="/contact"
        className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-xs font-medium tracking-widest text-secondary-foreground transition-colors hover:bg-accent"
      >
        WORK WITH US
        <ArrowRight className="size-3.5" aria-hidden="true" />
      </Link>
    </header>
  )
}
