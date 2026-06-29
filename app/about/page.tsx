import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Founders } from "@/components/founders"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"
import { BASE_PATH } from "@/lib/path"


export const metadata: Metadata = {
  title: "About SipMedia | Melbourne's Coffee Cup Advertising Platform",
  description:
    "Meet the team behind SipMedia, a Melbourne-based coffee cup advertising platform connecting local cafés and brands through every-day branded coffee cups.",
}

const values = [
  {
    title: "Quality Comes From Intention",
    body: "Good work comes from clarity, not chaos. We create campaigns that are thoughtfully crafted, not rushed.",
  },
  {
    title: "Create With Curiosity",
    body: "The best ideas come from genuine curiosity about a café, a neighborhood, and a brand's real goals.",
  },
  {
    title: "Community fuels growth",
    body: "When local businesses support each other, everyone grows. That belief sits behind every partnership we build.",
  },
  {
    title: "Advertising should add value",
    body: "We believe advertising works best when it feels like part of the moment, not an interruption to it.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <section className="bg-secondary py-20 md:py-28">

  <div className="mx-auto max-w-screen-2xl px-6 md:px-10">

    <div className="mx-auto max-w-5xl text-center">

      {/* Accent Dot */}
    <div className="mb-6 flex justify-center">
  <Sparkles className="h-6 w-6 text-foreground" />
</div>

      <h1 className="text-balance font-serif text-3xl leading-[1.1] text-foreground md:text-5xl lg:text-6xl">
        SipMedia is a Melbourne-based
        <br />
        <span className="text-accent">coffee cup advertising</span> platform.
      </h1>

      <p className="mx-auto mt-5 max-w-xl leading-relaxed">
        Discover coffee cup advertising insights, campaign strategies,
        branding inspiration, café partnerships, and the latest updates
        from Sip Media.
      </p>

    </div>

  </div>

</section>

      <section className="mx-auto max-w-screen-2xl px-6 pb-16 md:px-10 md:pb-24">      

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 pt-12">
          <div className="relative overflow-hidden rounded-[10px]">
            <Image
              src={`${BASE_PATH}/about.png`} 
              alt="About Sipmedia Agency"
              width={700}
              height={630}
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
      ABOUT SIPMEDIA
    </p>
            <h2 className="mt-2 pt-6 border-t text-balance font-serif text-3xl leading-tight text-foreground md:text-4xl">
              Coffee Cups. Real People. Lasting Impressions.
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
             Sip Media transforms everyday takeaway coffee cups into powerful advertising opportunities. Through strategic partnerships with premium cafés and hospitality venues, we help brands connect with customers in a way that feels natural, engaging, and memorable.

Our campaigns place your message directly into the hands of consumers as they move through their daily routines — creating meaningful brand exposure beyond traditional advertising channels.</p>

<p className="mt-6 leading-relaxed text-muted-foreground">We believe the best marketing happens in real-world moments. That's why we're building a platform where brands, cafés, and communities grow together through creative, experience-driven advertising.</p>

<p className="mt-6 leading-relaxed text-muted-foreground">One cup. One customer. One lasting impression at a time.</p>

            {/* <div className="mt-8 grid grid-cols-2 gap-6 border-t border-foreground/15 pt-6">
              <div>
                <p className="font-serif text-xl text-foreground">Ashley Zimiga</p>
                <p className="mt-1 text-xs tracking-widest text-foreground/60">
                  FOUNDER &amp; DESIGNER (SHE/HER)
                </p>
                <a
                  href="https://www.linkedin.com/company/sipmedia"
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
            </div> */}
          </div>
        </div>
      </section>
      {/* Story */}
      <section className="bg-secondary/80 py-16 md:py-24">
  <div className="mx-auto max-w-3xl px-6 text-center md:px-10">

    <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
      THE STORY
    </p>

    <h2 className="mt-6 font-serif text-3xl text-foreground md:text-4xl">
      Why &quot;Sip Media&quot;?
    </h2>

    <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
      <p>
        Years of working at fast-paced agencies left me feeling burnt out and
        drained creatively. I had to pause to think about what I truly wanted
        out of my career. I found that I was craving the ability to create
        designs that combined stunning visuals, powerful messaging, and positive
        impact.
      </p>

      <p>
        This idea is at the heart of how Sip Media approaches branding. By
        taking the time to understand a business and its goals, we create
        thoughtful, strategic campaigns that drive meaningful brand engagement
        and lasting growth.
      </p>
    </div>

    <div className="mt-8 flex justify-center">
      <Link
       href={`${BASE_PATH}/cafe-partnership`}
        className="inline-flex items-center gap-2 rounded-full border border-foreground/40 px-6 py-3 text-xs font-medium tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
      >
        BECOME A PARTNER
        <ArrowRight className="size-3.5" aria-hidden="true" />
      </Link>
    </div>

  </div>
</section>

<section className="mx-auto max-w-screen-2xl px-6 py-16 md:px-10 md:py-20">

 <div className="border-t border-foreground/20 pt-4">
        <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
         OUR PURPOSE
        </p>
      </div>
       {/* Heading */}
        <div className="mb-16">
          <h2 className="mt-6 font-serif text-3xl text-foreground md:text-5xl">
           Building Meaningful
            <br />
             Connections Through Coffee.
          </h2>
           <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
        Every coffee cup creates an opportunity to connect local
        businesses, cafés, and customers in a memorable way.
      </p>
        </div>

  <div className="relative mx-auto">


    <div className="mt-20 grid gap-8 lg:grid-cols-2">

      {/* Vision */}
      <div className="
        group relative overflow-hidden
        rounded-[15px]
        border-accent/50
        bg-secondary/50
        p-10
        backdrop-blur-sm
        transition-all duration-500
        hover:-translate-y-2
      ">

        <div className="mb-4 h-1 w-16 rounded-full bg-accent" />

        <p className="text-xs font-medium tracking-[0.10em] text-foreground uppercase">
          Our Vision
        </p>

        <h3 className="mt-3 font-serif text-2xl text-foreground">
          Transform Everyday
          Coffee Into
          Powerful Brand
          Experiences.
        </h3>

        <p className="mt-6 leading-relaxed text-muted-foreground">
          To become Australia's most trusted café advertising network,
          helping businesses grow through authentic community-driven
          connections and premium coffee experiences.
        </p>

      </div>

      {/* Mission */}
      <div className="
         group relative overflow-hidden
        rounded-[15px]
        border-accent/50
        bg-secondary/50
        p-10
        backdrop-blur-sm
        transition-all duration-500
        hover:-translate-y-2
      ">

        <div className="mb-4 h-1 w-16 rounded-full bg-accent" />

        <p className="text-xs font-medium tracking-[0.10em] text-foreground uppercase">
          Our Mission
        </p>

        <h3 className="mt-3 font-serif text-2xl text-foreground">
          Helping Brands
          Reach Customers
          Where Attention
          Naturally Happens.
        </h3>

        <p className="mt-6 leading-relaxed text-muted-foreground">
          We partner with premium cafés to place local brands directly
          into customers' hands, creating meaningful engagement,
          measurable results, and stronger community connections.
        </p>

      </div>

    </div>

  </div>
</section>

{/* Fouders New Section*/}
      <Founders />

      {/* Values */}
      <section className="mx-auto max-w-screen-2xl px-6 py-16 md:px-10 md:py-24">
        <div className="border-t border-foreground/20 pt-4">
          <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">OUR VALUES</p>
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
