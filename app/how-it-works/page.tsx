import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BarChart3,
  Coffee,
  HeartHandshake,
  MapPin,
  Megaphone,
  UsersRound,
  Sparkles,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"
import { BASE_PATH } from "@/lib/path"

export const metadata: Metadata = {
  title: "How Coffee Cup Advertising Works | SipMedia Melbourne",
  description:
    "See how SipMedia turns everyday coffee cups into local brand advertising — from café partnerships to branded cups and measurable campaign results.",
}

const steps = [
  {
    label: "Network Selection",
    title: "Premium Cafe Networks",
    body: "We place your campaign inside high-foot-traffic cafés in the Melbourne neighborhoods and customer locations that matter most to your brand.",
    icon: MapPin,
    details: ["Targeted local placement ", "Trusted everyday spaces", "High-visibility customer moments"],
  },
  {
    label: "Cup Branding",
    title: "Branded Coffee Cups",
    body: "Your message is printed directly onto coffee cups that customers hold, carry, photograph, and remember throughout their day.",
    icon: Coffee,
    details: ["Custom campaign artwork", "Tactile brand interaction", "Natural daily visibility"],
  },
  {
    label: "Daily Engagement",
    title: "Engaged Audience",
    body: "Café customers encounter your brand in a relaxed, trusted environment, creating a positive connection without interrupting their routine.",
    icon: UsersRound,
    details: ["Thousands of daily impressions", "Context people already enjoy", "Strong local recall"],
  },
  {
    label: "Campaign Reporting",
    title: "Measurable Impact",
    body: "We help you understand performance through campaign insights, reach indicators, and reporting that makes the value of your investment clear.",
    icon: BarChart3,
    details: ["Reach and impression tracking", "Location-level insights", "Campaign performance support"],
  },
]

const reasons = [
  {
    title: "High Visibility",
    body: "Your brand gets seen in a natural, high-attention setting.",
    icon: Megaphone,
  },
  {
    title: "Targeted Reach",
    body: "Connect with ideal customers in specific cafe locations.",
    icon: MapPin,
  },
  {
    title: "Positive Association",
    body: "Become part of a daily ritual people already love.",
    icon: HeartHandshake,
  },
]

export default function HowItWorksPage() {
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

      <h1 className="text-balance font-serif text-3xl leading-[1.2] text-foreground md:text-5xl lg:text-6xl">
        <span className="text-accent"><em>How coffee cup advertising works</em></span>
        <br />
        — SipMedia's Melbourne Campaign process.
      </h1>
 
      <p className="mx-auto mt-5 leading-relaxed">
       From café placement to campaign reporting, every SipMedia campaign turns everyday coffee moments <br/> into measurable brand visibility across Melbourne.
      </p>

    </div>

  </div>

</section>


    
      <section className="mx-auto max-w-screen-2xl px-6 py-12 md:px-10 md:py-16">
        <div className="border-t border-foreground/20 pt-4">
          <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
            CAMPAIGN JOURNEY
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
       <div>
          <h2 className="text-balance font-serif text-3xl leading-tight text-foreground md:text-5xl lg:col-span-7">
            From cafe placement to campaign reporting, each step is built for clarity.
          </h2>
          </div>
          <div>
          <div>
            <p className="leading-relaxed text-muted-foreground">
              SipMedia turns everyday coffee moments into memorable brand touchpoints through premium café partnerships, beautifully branded cups, and practical campaign reporting — all across Melbourne's busiest café neighborhoods.
            </p>
            <Link
              href={`${BASE_PATH}/cafe-partnership`}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-foreground/40 px-6 py-3 text-xs font-medium tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              START A CAMPAIGN
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
        </div>

        <div className="mt-16 space-y-16 md:space-y-20">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isReversed = index % 2 === 1

            return (
              <article
                key={step.title}
                className="grid grid-cols-1 items-center gap-8 border-t border-foreground/15 pt-10 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={`lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div className="grid grid-cols-[auto_1fr] gap-5 md:gap-7">
                    <div className="flex flex-col items-center gap-4">
                      <span className="font-mono text-5xl leading-none  text-foreground md:text-6xl">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="h-24 w-px bg-foreground/25" aria-hidden="true" />
                      <span className="[writing-mode:vertical-rl] rotate-180 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-foreground/55">
                        {step.label}
                      </span>
                    </div>

                    <div className="max-w-xl self-end pb-2 md:pb-6">
                      <h3 className="font-serif text-3xl leading-tight text-foreground md:text-4xl">
                        {step.title}
                      </h3>
                      <p className="mt-4 leading-relaxed text-muted-foreground">{step.body}</p>
                      <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {step.details.map((detail) => (
                          <li
                            key={detail}
                            className="border-t border-foreground/10 pt-3 text-sm leading-snug text-foreground/75"
                          >
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${isReversed ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div className="relative mx-auto flex aspect-[5/3.4] w-full max-w-md items-center justify-center overflow-hidden rounded-3xl bg-secondary/45 md:max-w-lg">
                    <div
                      className="absolute inset-6 rounded-3xl border border-background/60"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute -left-12 top-8 size-32 rounded-full bg-accent/50 blur-2xl"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute -bottom-12 right-4 size-40 rounded-full bg-background/70 blur-2xl"
                      aria-hidden="true"
                    />
                    <div className="relative flex size-40 rotate-45 items-center justify-center rounded-3xl bg-foreground shadow-sm md:size-48">
                      <Icon className="size-16 -rotate-45 text-background md:size-20" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-secondary/80 py-16 md:py-24">
        <div className="mx-auto max-w-screen-2xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
                WHY BRANDS LOVE SIPMEDIA
              </p>
              <h2 className="mt-6 text-balance font-serif text-3xl leading-tight text-foreground md:text-5xl">
                Awareness that lives inside a real customer ritual.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-7">
              {reasons.map((reason) => {
                const Icon = reason.icon

                return (
                  <div
                    key={reason.title}
                    className="border-t border-foreground/20 pt-6"
                  >
                    <Icon className="size-6 text-foreground" aria-hidden="true" />
                    <h3 className="mt-5 font-serif text-2xl text-foreground">{reason.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {reason.body}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-screen-2xl px-6 py-16 md:px-10 md:py-18">
        <div className="border-t border-foreground/20 pt-4">
        <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground"> CAMPAIGN SUPPORT</p>
      </div>
<div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
       <div>
          <h2 className="font-serif text-4xl text-foreground md:text-5xl"> Clear inputs, thoughtful execution, useful reporting.</h2>
        </div>


        <div>
          <div className="space-y-5 leading-relaxed text-muted-foreground lg:col-span-7">
            <p>
             Each campaign begins with your goals — audience, location, timing, and message — and the impression you want to leave. From there, SipMedia aligns café selection, cup distribution, and campaign creative so the final experience feels cohesive in the hands of real Melbourne customers.
            </p>
            <p>
              After launch, you receive practical reporting that helps you understand reach, customer exposure, and campaign performance — so your brand can keep learning and building momentum.
            </p>
          </div>
        </div>
        </div>
      </section>

      <Cta />
      <SiteFooter />
    </main>
  )
}
