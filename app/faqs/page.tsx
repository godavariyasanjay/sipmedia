import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"
import { FaqAccordion } from "@/components/faq-accordion"
import { Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Coffee Cup Advertising FAQs | SipMedia Melbourne",
  description:
    "Got questions about coffee cup advertising, café partnerships, or campaign pricing? Find answers about how SipMedia connects Melbourne brands and cafés.",
}

const faqs = [
  {
    question: "What is coffee cup advertising?",
    answer: "Coffee cup advertising is a local marketing channel where your brand message is printed directly onto takeaway coffee cups served at partner cafés. Customers carry, hold, and engage with your brand throughout their day — creating natural, repeated visibility without interrupting their routine.",
  },
  {
    question: "What types of brands do you work with?",
    answer: "We partner with local businesses of all sizes — from real estate agents and fitness studios to healthcare providers and retail brands — looking for genuine, local-community advertising across Melbourne.",
  },
  {
    question: "How much does a coffee cup advertising campaign cost?",
    answer:
      "Campaign pricing depends on the number of partner cafés, campaign duration, and cup volume. Get in touch and we'll tailor a package to your goals and budget.",
  },
  {
    question: "How long does a typical campaign run?",
    answer:
      "Most campaigns run for 4–12 weeks, though we offer flexible durations to match your marketing calendar and goals.",
  },
  {
    question: "Do I need to be based in Melbourne to advertise with SipMedia?",
    answer:
      "Our café network is based across Melbourne, so campaigns are best suited to brands targeting Melbourne customers and neighborhoods.",
  },
   {
    question: "How do I become a partner café?",
    answer:
      "Apply through our Café Partnership Application — we review submissions based on location, foot traffic, and audience fit, and only partner with a limited number of cafés per suburb.",
  },
   {
    question: "What's in it for my café?",
    answer:
      "Partner cafés receive free or subsidized premium branded cups, helping reduce packaging costs, plus the opportunity to earn ongoing revenue share — with no extra work for your staff.",
  },
   {
    question: "What makes SipMedia different from other local advertising?",
    answer:
      "Unlike digital ads people scroll past, coffee cup advertising puts your brand directly in someone's hand for the twenty-plus minutes they're holding their coffee — a personal, trusted, and hard-to-ignore touchpoint.",
  },
]

export default function FaqsPage() {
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
        Got Questions? 
        <br />
       We've Got Answers.
      </h1>

      <p className="mx-auto mt-5 max-w-xl leading-relaxed">
       Everything you need to know about SipMedia, coffee cup advertising, café partnerships, campaign pricing, and how it all works across Melbourne.
      </p>

    </div>

  </div>

</section>

     {/* FAQ */}
           <section className="mx-auto max-w-screen-2xl px-6 py-12 md:px-10 md:py-16">
  <div className="border-t border-foreground/20 pt-4">
    <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
      FAQs
    </p>
  </div>

  <div className="mt-8 grid gap-16 lg:grid-cols-[1fr_1.2fr]">
    
    {/* Left Side */}
    <div>
      <h2 className="font-serif text-3xl leading-tight text-foreground md:text-5xl"> 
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
