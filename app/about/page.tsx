import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "About | Slow Down Creative",
  description:
    "Slow Down Creative is a Lakota Woman-led design studio in Minneapolis, MN, founded by Ashley Zimiga.",
}

const values = [
  {
    title: "Quality Comes From Intention",
    body: "Good design, and good business, come from clarity, not chaos. We create work that's not just beautiful, but thoughtfully crafted.",
  },
  {
    title: "Create With Curiosity",
    body: "When we create from a place of curiosity this is where the magic happens. Here we create work that is truly one of a kind and channeled by human creativity.",
  },
  {
    title: "Wellbeing Fuels Great Work",
    body: "A burnt-out creative isn't a creative at their best. We believe that slowing down, refueling, and working with balance leads to the strongest ideas.",
  },
  {
    title: "Design For A Better World",
    body: "Design has power, and we use it responsibly. We believe in making choices that are good for brands, our planet, and humanity.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-10 md:px-10 md:pb-20 md:pt-16">
        <h1 className="text-balance font-serif text-4xl leading-[1.1] text-foreground md:text-6xl lg:text-7xl">
          Slow Down Creative is a
          <br />
          Lakota Woman-led Design
          <br />
          Studio in Minneapolis, MN
        </h1>
      </section>

      {/* Founder */}
      <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10 md:pb-24">
        <div className="border-t border-foreground/20 pt-4">
          <p className="text-xs font-medium tracking-widest text-foreground/70">MEET OUR FOUNDER</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-secondary">
            <Image
              src="/founder-ash.png"
              alt="Ashley Zimiga, Founder and Designer of Slow Down Creative"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="text-balance font-serif text-3xl leading-tight text-foreground md:text-4xl">
              Meet Ash, the Founder and Designer behind Slow Down Creative.
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Hi, I&apos;m Ash - a proud Lakota woman, and designer with more than a decade of
              brand-building experience. In 2023, I founded my own studio, Slow Down Creative, to
              help mission-driven brands build lasting identities through intentional design. I
              believe design holds powerful potential, and I&apos;m passionate about using it to
              create the kind of change I want to see in the world.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-foreground/15 pt-6">
              <div>
                <p className="font-serif text-xl text-foreground">Ashley Zimiga</p>
                <p className="mt-1 text-xs tracking-widest text-foreground/60">
                  FOUNDER &amp; DESIGNER (SHE/HER)
                </p>
                <a
                  href="https://www.linkedin.com/company/slow-down-creative"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium tracking-widest text-foreground transition-opacity hover:opacity-70"
                >
                  LINKEDIN
                  <ArrowRight className="size-3" aria-hidden="true" />
                </a>
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>
                  <span className="text-foreground/60">SUN</span> / Leo
                </p>
                <p>
                  <span className="text-foreground/60">MOON</span> / Libra
                </p>
                <p>
                  <span className="text-foreground/60">RISING</span> / Libra
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-widest text-foreground/70">THE STORY</p>
          <h2 className="mt-6 font-serif text-3xl text-foreground md:text-4xl">
            Why &quot;Slow Down&quot;?
          </h2>
          <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
            <p>
              Years of working at fast-paced agencies left me feeling burnt out and drained
              creatively. I had to pause to think about what I truly wanted out of my career. I
              found that I was craving the ability to create designs that combined stunning visuals,
              powerful messaging, and positive impact. But how would I do it? By starting my own,
              independent design firm, of course! I called it Slow Down Creative because sometimes
              you need to slow down to see the best path forward.
            </p>
            <p>
              This idea is at the heart of how Slow Down Creative approaches branding. By taking the
              time to understand a business and its goals, we create thoughtful, strategic design
              work that drives sustained growth. When we slow down, we move forward with greater
              clarity and purpose. Plus, we get to enjoy our lives and everything around us a little
              bit more. And that, my friends, is a beautiful thing.
            </p>
          </div>
          <Link
            href="/process"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-foreground/40 px-6 py-3 text-xs font-medium tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            OUR PROCESS
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="border-t border-foreground/20 pt-4">
          <p className="text-xs font-medium tracking-widest text-foreground/70">OUR VALUES</p>
        </div>
        <h2 className="mt-6 font-serif text-3xl text-foreground md:text-5xl">
          Our work is grounded by
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
          {values.map((value, i) => (
            <div key={value.title} className="border-t border-foreground/15 pt-6">
              <p className="font-mono text-sm text-accent-foreground/70">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-serif text-2xl text-foreground">{value.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{value.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Cta />
      <SiteFooter />
    </main>
  )
}
