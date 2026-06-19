import type { Metadata } from "next"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"
import { FaqAccordion } from "@/components/faq-accordion"

export const metadata: Metadata = {
  title: "FAQs | Sip Media Agency",
  description:
    "Stories, ideas, and creative sparks. The latest studio news, insights, and everything that inspires us.",
}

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

export default function FaqsPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

     <section className="mx-auto max-w-screen-2xl px-6 py-12 md:px-10 md:py-16">
  <div className="mx-auto max-w-5xl text-center">

    {/* Accent Dot */}
    <div className="mb-6 flex justify-center">
      <div className="h-2 w-2 rounded-full bg-[#D4A62A]" />
    </div>

    <h1 className="text-balance font-serif text-4xl leading-[1.1] text-foreground md:text-6xl lg:text-7xl">
      Stories, Ideas, and
      <br />
      Creative Sparks.
    </h1>

    <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">
       Discover coffee cup advertising insights, campaign strategies,
      branding inspiration, café partnerships, and the latest updates
      from Sip Media.
    </p>

  </div>
</section>

     {/* FAQ */}
           <section className="mx-auto max-w-screen-2xl px-6 py-12 md:px-10 md:py-16">
  <div className="border-t border-foreground/20 pt-4">
    <p className="text-xs font-medium tracking-[0.2em] uppercase text-foreground/70">
      FAQs
    </p>
  </div>

  <div className="mt-10 grid gap-16 lg:grid-cols-[1fr_1.2fr]">
    
    {/* Left Side */}
    <div>
      <h2 className="font-serif text-5xl leading-tight text-foreground md:text-6xl">
        Frequently Asked
      </h2>

      <p className="mt-6 max-w-sm text-muted-foreground leading-relaxed">
        Everything you need to know about Sip Media, coffee cup advertising,
        campaign management, pricing, and partnerships.
      </p>
    </div>

    {/* Right Side */}
    <div>
      <FaqAccordion items={faqs} />
    </div>

  </div>
</section>

      <Cta />
      <SiteFooter />
    </main>
  )
}
