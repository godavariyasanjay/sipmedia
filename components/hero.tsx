import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
      {/* warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 size-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle at center, oklch(0.83 0.13 65 / 0.9), oklch(0.9 0.08 80 / 0.4) 55%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <h1 className="text-balance font-serif text-4xl leading-[1.1] text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          <em className="italic">Coffee Cup Advertising </em>{" " }
          that connects local {" " }
          <em className="italic">brands with everyday</em>{" " }
          customers.
        </h1><br/>
        <p>Put your brand directly into customers'
hands through premium cafés across Melbourne.</p>
        <div className="mt-10 flex items-center justify-center gap-6">
          <a
            href="#work"
            className="rounded-full border border-foreground/40 px-7 py-3 text-xs font-medium tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
           CAMPAIGNS
          </a>
          <a
            href="#process"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-foreground transition-opacity hover:opacity-70"
          >
            BECOME A PARTNER
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
