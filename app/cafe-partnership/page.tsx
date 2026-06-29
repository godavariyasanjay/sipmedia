import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer" 
import { Sparkles } from "lucide-react";
import Image from "next/image"
import { BASE_PATH } from "@/lib/path"
import { CafePartnershipForm } from "@/components/cafe-partnership-form"

export const metadata: Metadata = {
  title: "Café Partnership Application | SipMedia Melbourne",
  description:
    "Apply to partner your café with SipMedia. Get free or subsidized branded coffee cups, cut packaging costs, and earn revenue — join our Melbourne network.",
}


export default function CafePartnership() {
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
        Café Partnership Application
      </h1>

      <p className="mx-auto mt-5 max-w-xl leading-relaxed">
        Discover how SipMedia helps your café earn more, reduce packaging costs, and connect with customers — apply below to become a partner café.
      </p>

    </div>

  </div>

</section>

     {/* FAQ */}
           <section className="mx-auto max-w-screen-2xl px-6 py-12 md:px-10 md:py-16">
  <div className="border-t border-foreground/20 pt-4">
    <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
      Cafe Partnership
    </p>
  </div>

  <div className="mt-8 grid gap-16 lg:grid-cols-[1fr_1.2fr]">
    
    {/* Left Side */}
    <div>
      <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
        Become a partner cafe
      </h2>

       {/* Image */}
  <div className="mt-5 overflow-hidden rounded-[15px]">
    <Image
      src={`${BASE_PATH}/parnership-caffe.png`} 
      alt="Café owner partnering with SipMedia coffee cup advertising network in Melbourne"
      width={700}
      height={450}
      className="
        aspect-[16/10]
        w-full
        object-cover
        shadow-[0_20px_60px_rgba(0,0,0,0.08)]
      "
    />
  </div>

      <p className="mt-6 text-muted-foreground leading-relaxed">
        Join SipMedia's growing network of partner cafés across Melbourne. You'll receive free or subsidized premium branded coffee cups, reduce your packaging costs, and earn ongoing revenue — all without changing how your café already runs.</p>
<p className="mt-6 text-muted-foreground leading-relaxed">Thank you for your interest in partnering with SipMedia. Please complete the application below so we can learn about your café, your customers, and how we can work together. Our team reviews every application personally and follows up within a few business days.
 </p>
    </div>

    {/* Right Side */}
    <div className="rounded-3xl border bg-secondary/20 border-foreground/10 bg-card p-8 md:p-10">
      
    <CafePartnershipForm />

    </div>

  </div>
</section>

      <Cta />
      <SiteFooter />
    </main>
  )
}
