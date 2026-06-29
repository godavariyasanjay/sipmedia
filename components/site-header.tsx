"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ArrowRight } from "lucide-react"
import { useState } from "react"
import Image from "next/image"
import { BASE_PATH } from "@/lib/path"

const navLinks = [
  { label: "HOME", href: `${BASE_PATH}/` },
  { label: "ABOUT", href: `${BASE_PATH}/about` },
  { label: "HOW IT WORKS", href: `${BASE_PATH}/how-it-works` },
  { label: "ADVERTISERS", href: `${BASE_PATH}/advertisers` },
  { label: "FAQs", href: `${BASE_PATH}/faqs` },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileMenu, setMobileMenu] = useState(false)

  return ( 
    <header className="relative z-50 mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-6 md:px-10">

  {/* MOBILE MENU BUTTON */}
  <button
    onClick={() => setMobileMenu(!mobileMenu)}
    className="p-1
    text-foreground
    md:hidden"
    aria-label="Toggle menu"
  >
    {mobileMenu ? (
      <X className="h-5 w-5" strokeWidth={2.5} />
    ) : (
      <Menu className="h-5 w-5" strokeWidth={2.5} />
    )}
  </button>

  {/* DESKTOP NAVIGATION */}
  <nav
    className="hidden items-center gap-6 md:flex"
    aria-label="Primary"
  >
    {navLinks.map((link) => {
      const active = pathname === link.href

      return (
        <Link
  key={link.label}
  href={link.href}
  aria-current={active ? "page" : undefined}
  className={`
    group relative flex items-center gap-2
    text-xs font-medium tracking-widest
    transition-all duration-300
    ${
      active
        ? "text-foreground"
        : "text-foreground/70 hover:text-foreground"
    }
  `}
>
  <span
    className={`
      h-1.5 w-1.5 rounded-full bg-accent
      transition-all duration-300
      ${
        active
          ? "opacity-100 scale-100"
          : "opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100"
      }
    `}
  />

  <span className="transition-transform duration-300 group-hover:translate-x-1">
    {link.label}
  </span>
</Link>
      )
    })}
  </nav>

  {/* LOGO */}
  <Link
    href={`${BASE_PATH}/`}
    className="
      absolute left-1/2 -translate-x-1/2
    "
  >
    <Image
      src={`${BASE_PATH}/logo.png`} 
      alt="Sip Media"
      width={180}
      height={60}
      priority
      className="h-auto w-[150px] md:w-[180px]"
    />
  </Link>

  {/* DESKTOP CTA */}
  <Link
    href={`${BASE_PATH}/cafe-partnership`}
    className="
      hidden md:inline-flex
      items-center gap-2
      rounded-full
      bg-secondary
      px-5 py-2.5
      text-xs
      font-medium
      tracking-widest
      text-secondary-foreground
      transition-colors
      hover:bg-accent
    "
  >
    PARTNER WITH US
    <ArrowRight className="size-3.5" />
  </Link>

  {/* SPACER FOR MOBILE */}
  <div className="w-11 md:hidden" />

  {/* MOBILE MENU */}
  <div
    className={`
      absolute left-4 right-4 top-full z-50 mt-4
      origin-top overflow-hidden
      rounded-[28px]
      border border-black/5
      bg-white/95
      shadow-[0_30px_80px_rgba(0,0,0,.12)]
      backdrop-blur-xl
      transition-all duration-300
      md:hidden
      ${
        mobileMenu
          ? "pointer-events-auto opacity-100 translate-y-0"
          : "pointer-events-none opacity-0 -translate-y-3"
      }
    `}
  >
    <nav className="flex flex-col p-6">
      {navLinks.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          onClick={() => setMobileMenu(false)}
          className="
            border-b border-black/5
            py-4
            text-sm
            font-medium
            tracking-widest
            transition-colors
            hover:text-[#D4A62A]
          "
        >
          {link.label}
        </Link>
      ))}

      <Link
        href={`${BASE_PATH}/contact`}
        onClick={() => setMobileMenu(false)}
        className="
          mt-6 flex items-center justify-center gap-2
          rounded-full
          bg-secondary
          px-6 py-4
          text-xs
          font-medium
          tracking-widest
          transition-transform
          hover:scale-[1.02]
        "
      >
        PARTNER WITH US
        <ArrowRight className="size-4" />
      </Link>
    </nav>
  </div>

</header>
  )
}
