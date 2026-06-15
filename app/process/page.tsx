import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"
import { FaqAccordion } from "@/components/faq-accordion"

export const metadata: Metadata = {
  title: "Process | Slow Down Creative",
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
    question: "What makes Slow Down Creative different?",
    answer:
      "Whether we're working together on a brand identity or a graphic design project, our goal is to bring more ease, clarity, and connection into the process. We're here not just to create beautiful work, but to build genuine connections. Slow Down Creative isn't just a design service. It's a philosophy. We believe that when we slow down, we make space for creativity, rest, and intention. Our hope is that every client walks away not only with a brand or project they love, but also with a renewed sense of calm, confidence, and clarity.",
  },
]

export default function ProcessPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-10 md:px-10 md:pb-20 md:pt-16">
        <h1 className="text-balance font-serif text-4xl leading-[1.1] text-foreground md:text-6xl lg:text-7xl">
          We blend intention with
          <br />
          imagination to build brands
          <br />
          that last. Here&apos;s how we do it.
        </h1>
      </section>

      {/* Phases */}
      <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10 md:pb-24">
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

      {/* Experience */}
      <section className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-widest text-foreground/70">EXPERIENCE</p>
          <h2 className="mt-6 text-balance font-serif text-3xl leading-tight text-foreground md:text-4xl">
            Built on years of experience inside top agencies and marketing teams
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Before starting Slow Down Creative, we spent years behind the scenes working alongside
            agencies, in-house teams, and brands of all sizes. We&apos;ve seen what helps a brand
            thrive, what gets in the way, and what&apos;s often overlooked when speed takes the lead.
            Our process was thoughtfully shaped to create space for collaboration, for clarity, and
            for creative solutions that last.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="border-t border-foreground/20 pt-4">
          <p className="text-xs font-medium tracking-widest text-foreground/70">FAQS</p>
        </div>
        <h2 className="mt-6 font-serif text-3xl text-foreground md:text-5xl">Frequently Asked</h2>
        <FaqAccordion items={faqs} />
      </section>

      <Cta />
      <SiteFooter />
    </main>
  )
}
