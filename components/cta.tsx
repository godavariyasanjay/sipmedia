import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Cta() {
  return (
    <section id="contact" className="mx-auto max-w-screen-2xl px-6 py-12 md:px-10">
      <div className="border-t border-foreground/20 pt-16" />
      <div className="relative overflow-hidden rounded-3xl">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 120% at 75% 60%, oklch(0.7 0.2 40) 0%, oklch(0.82 0.16 60) 35%, oklch(0.92 0.08 80) 70%, oklch(0.97 0.02 90) 100%)",
          }}
        />
        <div className="relative px-8 py-20 md:px-14 md:py-28">
          <h2 className="text-balance font-serif text-4xl leading-tight text-foreground md:text-6xl">
            Let{"'"} get your brand into someone{"'"}s hands, one cup at a time!.
          </h2>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-foreground/50 bg-background/30 px-7 py-3 text-xs font-medium tracking-widest text-foreground backdrop-blur transition-colors hover:bg-foreground hover:text-background"
          >
            PARTNER WITH US
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
