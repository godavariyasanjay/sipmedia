import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Process | Sip Media Agency",
  description:
    "We blend intention with imagination to build brands that last. Here's how we do it.",
}

const phases = [
  {
    phase: "Phase One",
    title: "Discovery & Alignment",
    body: "We explore how design can help your brand better connect with your audience and evolve with intention. This includes reviewing industry trends, visual inspiration, and brand influences, along with facilitated moodboard sessions that help clarify your visual direction.",
    listLabel: "PROCESS MAY INCLUDE:",
    list: [
      "Discovery Call",
      "Questionaire Workshop",
      "Brand Audit",
      "Moodboard Design",
      "Visual Direction Session",
    ],
  },
  {
    phase: "Phase Two",
    title: "Brand Creation",
    body: "With the creative direction established, we begin shaping your visual identity. This includes presenting multiple concept directions, exploring creative possibilities in depth, and designing real-world applications to ensure your brand works seamlessly across all key touchpoints, both digital and physical.",
    listLabel: "PROCESS MAY INCLUDE:",
    list: [
      "Visual Identity Design",
      "Logo Suite Creation",
      "Typography and Color System",
      "Brand Guidelines",
    ],
  },
  {
    phase: "Phase Three",
    title: "Activation & Support",
    body: "Once your brand is fully developed, we'll make sure you have everything you need to bring it to life. From launch toolkits and campaign-ready assets to continued creative guidance, we provide the resources and support to help you activate with confidence and grow with intention.",
    listLabel: "TYPICAL DELIVERABLES:",
    list: [
      "Website Design",
      "Campaign Execution",
      "Brand Rollout",
      "Packaging Design",
      "Pitch Decks",
      "Social Assets",
      "Digital Templates",
      "Production Design",
    ],
  },
]

const faqs = [
  {
    question: "What types of brands do you work with?",
    answer:
      "We collaborate with brands across many industries, and we're especially inspired by those that are purpose driven. We're a great fit for teams who care about people, the planet, and creating positive change in the world. Our best work happens with brands who are here to uplift, inspire, and support their communities in meaningful ways. ☻\n\nWe've worked with organizations in non-profits, sustainability, food and beverage, CPG, health and wellness, ecommerce, education, finance, tech, and beyond. If your industry isn't listed but our values resonate with you, we'd still love to hear from you!",
  },
  {
    question: "What is your average project price?",
    answer:
      "Our brand identity projects start at $6,000. Pricing can vary depending on the brand tools you need, the depth of the rebrand or refresh, and the size and needs of your organization. To get a more accurate estimate, we'd love to schedule an introduction call together to get to know more about you and your project. This will give us everything we need to know to create a custom quote tailored to your goals. Reach out to us at hello@slowdowncreative to get started.",
  },
  {
    question: "How long does a branding or design project typically take?",
    answer:
      "Our brand identity projects typically take between 6-8 weeks from start to finish. Our website design projects take around 6-8 weeks as well. These estimates can vary pending client availability, holidays, or out of offices. For other types of projects it's best for us to jump on a call together and discuss our current availability and schedule. If you're thinking of a rebrand or design work in your future, don't hesitate to reach out! It's best to reach out at least 2 months in advance prior to starting a project to make sure we have upcoming availability. We have busy seasons and tend to fill up our books quickly.",
  },
  {
    question: "Do I need to be in Minneapolis, MN to work with you?",
    answer:
      "Not at all! We operate our meetings from Zoom and have systems in place that make it effortless to work from anywhere. We are happy to collaborate with clients from all over the United States and Globally.",
  },
  {
    question: "What makes Sip Media Agency different?",
    answer:
      "Whether we're working together on a brand identity or a graphic design project, our goal is to bring more ease, clarity, and connection into the process. We're here not just to create beautiful work, but to build genuine connections. Sip Media Agency isn't just a design service. It's a philosophy. We believe that when we slow down, we make space for creativity, rest, and intention. Our hope is that every client walks away not only with a brand or project they love, but also with a renewed sense of calm, confidence, and clarity.",
  },
]

export default function ProcessPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      <section className="mx-auto max-w-screen-2xl px-6 pb-12 pt-10 md:px-10 md:pb-20 md:pt-16">
        <h1 className="text-balance font-serif text-4xl leading-[1.1] text-foreground md:text-6xl lg:text-7xl">
          We blend intention with
          <br />
          imagination to build brands
          <br />
          that last. Here&apos;s how we do it.
        </h1>
      </section>

      {/* Phases */}
      <section className="mx-auto max-w-screen-2xl px-6 pb-16 md:px-10 md:pb-24">
        <div className="border-t border-foreground/20 pt-4">
          <p className="text-xs font-medium tracking-widest text-foreground/70">PROCESS OVERVIEW</p>
        </div>

        <div className="mt-12 flex flex-col gap-16">
          {phases.map((phase) => (
            <div
              key={phase.phase}
              className="grid grid-cols-1 gap-8 border-t border-foreground/15 pt-10 lg:grid-cols-12 lg:gap-12"
            >
              <p className="text-xs font-medium tracking-widest text-accent-foreground/70 lg:col-span-3">
                {phase.phase.toUpperCase()}
              </p>
              <div className="lg:col-span-5">
                <h2 className="font-serif text-3xl text-foreground md:text-4xl">{phase.title}</h2>
                <p className="mt-5 leading-relaxed text-muted-foreground">{phase.body}</p>
              </div>
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-widest text-foreground/70">
                  {phase.listLabel}
                </p>
                <ul className="mt-4 space-y-2">
                  {phase.list.map((item) => (
                    <li
                      key={item}
                      className="border-b border-foreground/10 pb-2 text-foreground/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* Ads section */}
       <section className="relative overflow-hidden px-6 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Hero Visual */}
        <div className="relative mx-auto max-w-5xl">

          {/* Glow */}
          <div className="absolute inset-0 flex justify-center">
            <div className="h-[500px] w-[500px] rounded-full bg-[#D4A62A]/20 blur-[120px]" />
          </div>

          {/* Main Image */}
          <div className="relative flex justify-center">
            <Image
              src="/brand-cups-hero.png"
              alt="Sip Media Coffee Advertising"
              width={900}
              height={700}
              className="relative z-10 object-contain"
            />
          </div>

          {/* Stat Card Left */}
          <div className="absolute left-0 top-40 hidden rounded-3xl border border-white/40 bg-white/70 p-6 backdrop-blur-md lg:block">
            <p className="text-xs tracking-[0.2em] text-muted-foreground">
              DAILY IMPRESSIONS
            </p>

            <h3 className="mt-4 font-serif text-5xl">
              2.4M+
            </h3>

            <p className="mt-3 text-sm text-muted-foreground">
              Premium audience exposure every day.
            </p>
          </div>

          {/* Stat Card Right */}
          <div className="absolute right-0 top-24 hidden rounded-3xl border border-white/40 bg-black/20 p-6 text-white backdrop-blur-md lg:block">
            <p className="text-xs tracking-[0.2em]">
              CAFÉ PARTNERS
            </p>

            <h3 className="mt-4 font-serif text-5xl">
              500+
            </h3>

            <p className="mt-3 text-sm text-white/80">
              High-traffic locations.
            </p>
          </div>

        </div>

        {/* Content */}
        <div className="mx-auto mt-12 max-w-4xl text-center">

          <p className="text-xs font-medium tracking-[0.25em] text-[#D4A62A]">
            PREMIUM COFFEE. PREMIUM CONNECTIONS.
          </p>

          <h2 className="mt-6 font-serif text-5xl leading-[0.95] md:text-7xl">
            Advertise Where
            <br />
            Customers Actually Engage
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Your brand, placed directly into the moments that matter.
            Sip Media transforms everyday coffee cups into powerful
            advertising experiences that create real-world visibility
            and lasting customer recall.
          </p>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#D4A62A] px-8 py-4 text-sm font-medium tracking-widest text-black transition-all hover:scale-105"
            >
              PARTNER WITH US
              <ArrowRight className="size-4" />
            </Link>
          </div>

        </div>

        {/* Brands */}
        <div className="mt-20 border-t border-border pt-10">

          <p className="mb-8 text-center text-xs tracking-[0.25em] text-muted-foreground">
            TRUSTED BY LEADING BRANDS
          </p>

          <div className="flex flex-wrap items-center justify-center gap-10 opacity-60">
            <span>GOOGLE</span>
            <span>TESLA</span>
            <span>SPOTIFY</span>
            <span>NIKE</span>
            <span>AIRBNB</span>
          </div>

        </div>

      </div>
    </section>   


      {/* Experience */}
      <section className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-widest text-foreground/70">EXPERIENCE</p>
          <h2 className="mt-6 text-balance font-serif text-3xl leading-tight text-foreground md:text-4xl">
            Built on years of experience inside top agencies and marketing teams
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Before starting Sip Media Agency, we spent years behind the scenes working alongside
            agencies, in-house teams, and brands of all sizes. We&apos;ve seen what helps a brand
            thrive, what gets in the way, and what&apos;s often overlooked when speed takes the lead.
            Our process was thoughtfully shaped to create space for collaboration, for clarity, and
            for creative solutions that last.
          </p>
        </div>
      </section>

      {/* FAQ */}
      

<section className="mx-auto max-w-screen-2xl px-6 py-24 md:px-10">
  {/* Header */}
  <div className="mx-auto max-w-3xl text-center">
    <p className="text-xs font-medium tracking-widest text-foreground/70">
      BENEFITS OF MARKETING WITH US
    </p>

    <h2 className="mt-6 font-serif text-3xl text-foreground md:text-4xl">
      Turning Every Sip Into
      <span className="italic"> Brand Visibility</span>
    </h2>
    <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted-foreground">
      From premium café partnerships to everyday customer engagement,
      discover how Sip Media transforms coffee cups into powerful
      advertising experiences.
    </p>
  </div>

  <div className="mt-24 space-y-28">

    {/* STEP 01 */}
    <div className="grid items-center gap-12 lg:grid-cols-2">

      <div>
        <div className="flex items-center gap-4">
          <span className="font-serif text-4xl text-[#D4A62A]/25">
            01
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h3 className="mt-6 font-serif text-3xl text-foreground">
          Strategic Café Partnerships
        </h3>

        <p className="mt-5 leading-relaxed text-muted-foreground">
          We carefully partner with premium cafés, restaurants, and
          hospitality venues that attract your ideal audience. Every
          location is selected to maximize visibility, engagement, and
          campaign performance.
        </p>

        <div className="mt-8 space-y-3 text-sm text-muted-foreground">
          <p>High-Traffic Locations</p>
          <p>Targeted Customer Reach</p>
        </div>
      </div>

      <div
        className="
          overflow-hidden
          rounded-[26px]
          border
          border-[#E7DDD0]
          bg-[#F8F4ED]
          p-3
          shadow-[0_20px_50px_rgba(0,0,0,0.08)]
        "
      >
        <Image
          src="/process.png"
          alt="Cafe partnership"
          width={800}
          height={500}
          className="h-[340px] w-full rounded-[18px] object-cover"
        />
      </div>
    </div>

    {/* STEP 02 */}
    <div className="grid items-center gap-12 lg:grid-cols-2">

      <div
        className="
          order-2
          lg:order-1
          overflow-hidden
          rounded-[26px]
          border
          border-[#E7DDD0]
          bg-[#F8F4ED]
          p-3
          shadow-[0_20px_50px_rgba(0,0,0,0.08)]
        "
      >
        <Image
          src="/process.png"
          alt="Coffee cup branding"
          width={800}
          height={500}
          className="h-[340px] w-full rounded-[18px] object-cover"
        />
      </div>

      <div className="order-1 lg:order-2">

        <div className="flex items-center gap-4">
          <span className="font-serif text-4xl text-[#D4A62A]/25">
            02
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h3 className="mt-6 font-serif text-3xl text-foreground">
          Premium Cup Branding
        </h3>

        <p className="mt-5 leading-relaxed text-muted-foreground">
          Your brand message is integrated directly onto takeaway coffee
          cups through creative, high-quality print campaigns that feel
          natural, memorable, and impossible to ignore.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4">

          <div className="rounded-2xl border bg-background p-4">
            <p className="text-sm font-medium">
              Creative Design
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Campaign-ready artwork
            </p>
          </div>

          <div className="rounded-2xl border bg-background p-4">
            <p className="text-sm font-medium">
              Premium Printing
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              High-quality production
            </p>
          </div>

        </div>
      </div>
    </div>

    {/* STEP 03 */}
    <div className="grid items-center gap-12 lg:grid-cols-2">

      <div>

        <div className="flex items-center gap-4">
          <span className="font-serif text-4xl text-[#D4A62A]/25">
            03
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h3 className="mt-6 font-serif text-3xl text-foreground">
          Everyday Brand Exposure
        </h3>

        <p className="mt-5 leading-relaxed text-muted-foreground">
          As customers carry their coffee throughout the day, your brand
          travels through offices, meetings, co-working spaces, events,
          and social environments, creating thousands of meaningful
          impressions.
        </p>

        <div className="mt-8 rounded-2xl border border-[#E7DDD0] bg-[#F8F4ED] p-5">
          <p className="italic text-muted-foreground">
            "Every coffee cup becomes a moving billboard."
          </p>
        </div>
      </div>

      <div
        className="
          overflow-hidden
          rounded-[26px]
          border
          border-[#E7DDD0]
          bg-[#F8F4ED]
          p-3
          shadow-[0_20px_50px_rgba(0,0,0,0.08)]
        "
      >
        <Image
          src="/process.png"
          alt="Brand exposure"
          width={800}
          height={500}
          className="h-[340px] w-full rounded-[18px] object-cover"
        />
      </div>
    </div>
    {/* STEP 04 */}
<div className="grid items-center gap-12 lg:grid-cols-2">

  <div
    className="
      order-2
      lg:order-1
      overflow-hidden
      rounded-[26px]
      border
      border-[#E7DDD0]
      bg-[#F8F4ED]
      p-3
      shadow-[0_20px_50px_rgba(0,0,0,0.08)]
    "
  >
    <Image
      src="/process.png"
      alt="Campaign analytics"
      width={800}
      height={500}
      className="h-[340px] w-full rounded-[18px] object-cover"
    />
  </div>

  <div className="order-1 lg:order-2">

    <div className="flex items-center gap-4">
      <span className="font-serif text-4xl text-[#D4A62A]/25">
        04
      </span>
      <div className="h-px flex-1 bg-border" />
    </div>

    <h3 className="mt-6 font-serif text-3xl text-foreground">
      Campaign Results & Insights
    </h3>

    <p className="mt-5 leading-relaxed text-muted-foreground">
      We help brands understand campaign performance through reach estimates,
      distribution reporting, and audience insights. Every campaign is designed
      to maximize visibility while delivering measurable value.
    </p>

    <div className="mt-8 grid grid-cols-2 gap-4">

      <div className="rounded-2xl border bg-background p-4">
        <p className="text-sm font-medium">
          Reach Tracking
        </p>

        <p className="mt-1 text-xs text-muted-foreground">
          Measure campaign exposure
        </p>
      </div>

      <div className="rounded-2xl border bg-background p-4">
        <p className="text-sm font-medium">
          Performance Reports
        </p>

        <p className="mt-1 text-xs text-muted-foreground">
          Actionable campaign insights
        </p>
      </div>

    </div>

    <div className="mt-8 rounded-2xl border border-[#E7DDD0] bg-[#F8F4ED] p-5">
      <p className="italic text-muted-foreground">
        "Visibility is valuable. Measurable visibility is powerful."
      </p>
    </div>

  </div>
</div>

  </div>
</section>

      <Cta />
      <SiteFooter />
    </main>
  )
}
