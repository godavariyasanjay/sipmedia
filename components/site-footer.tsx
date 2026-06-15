import Link from "next/link"
import { ArrowRight } from "lucide-react"

const siteLinks = [
  { label: "HOME", href: "/" },
  { label: "WORK", href: "/work" },
  { label: "PROCESS", href: "/process" },
  { label: "CONTACT", href: "/contact" },
]
const socialLinks = [
  { label: "LINKEDIN", href: "https://www.linkedin.com/company/slow-down-creative" },
  { label: "INSTAGRAM", href: "https://www.instagram.com/slowdown.creative/" },
  { label: "PINTEREST", href: "https://www.pinterest.com/slowdowncreative/" },
  {
    label: "OUR STUDIO PLAYLISTS",
    href: "https://open.spotify.com/user/316ydpvmpad5jb43whc5ykmyv4ni",
  },
]

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-7xl px-6 pb-12 pt-8 md:px-10">
      <div className="grid grid-cols-1 gap-12 border-t border-foreground/20 pt-12 md:grid-cols-4">
        <div>
          <p className="text-xs font-semibold tracking-widest text-foreground">WEBSITE</p>
          <ul className="mt-5 space-y-2">
            {siteLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-foreground/70 transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="text-xs font-semibold tracking-widest text-foreground">
            SIGN UP FOR OUR NEWSLETTER
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Be the first to see our latest launches, ongoing projects, and mindful studio moments.
          </p>
          <form className="mt-5 flex max-w-sm items-center gap-2">
            <input
              type="email"
              required
              placeholder="Enter Email Here"
              aria-label="Email address"
              className="w-full rounded-full border border-foreground/30 bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium tracking-widest text-background transition-opacity hover:opacity-80"
            >
              SUBMIT
            </button>
          </form>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest text-foreground">FOLLOW US</p>
          <ul className="mt-5 space-y-2">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-foreground/70 transition-colors hover:text-foreground"
                >
                  {link.label}
                  <ArrowRight className="size-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-2 border-t border-foreground/20 pt-6 text-xs tracking-widest text-foreground/60 sm:flex-row sm:items-center sm:justify-between">
        <p>PROUDLY LAKOTA WOMAN OWNED</p>
        <p>&copy;2026 SLOW DOWN CREATIVE, LLC.</p>
        <p>BASED IN MINNEAPOLIS, MN</p>
      </div>
    </footer>
  )
}
