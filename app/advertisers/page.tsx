import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"
import Image from "next/image"
import { BASE_PATH } from "@/lib/path"

import {
  Coffee,
   ScanLine,
  Megaphone,
  Users,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Advertise on Coffee Cups | SipMedia Melbourne",
  description:
    "Put your brand directly into customers' hands. Partner with SipMedia for targeted, high-visibility coffee cup advertising across Melbourne's top cafés.",
}

export default function Advertisers() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      {/* <section className="mx-auto max-w-screen-2xl px-6 pb-12 pt-10 md:px-10 md:pb-20 md:pt-16">
        <h1 className="text-balance font-serif text-4xl leading-[1.1] text-foreground md:text-6xl lg:text-7xl">
          We blend intention with
          <br />
          imagination to build brands
          <br />
          that last. Here&apos;s how we do it.
        </h1>
      </section> */}

    
      
      {/* Ads section */}
       <section className="relative overflow-hidden bg-[#16110C] px-6 py-28 md:px-10">

  {/* Background Glow */}
  <div className="absolute left-1/2 top-1/2 h-[850px] w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4A62A]/20 blur-[180px]" />

  {/* Noise */}
  <div
    className="absolute inset-0 opacity-[0.03]"
    style={{
      backgroundImage:
        "radial-gradient(circle, rgba(255,255,255,.6) 1px, transparent 1px)",
      backgroundSize: "30px 30px",
    }}
  />

  <div className="relative mx-auto max-w-7xl">

    {/* Heading */}
    <div className="text-center">

      <p className="text-xs font-medium tracking-[0.35em] text-accent">
        HOW THE CUP WORKS
      </p>

      <h2 className="mt-6 font-serif text-5xl leading-[0.95] text-white md:text-7xl">
        One Cup.
        <br />
        Three Brand Moments.
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
       Free or subsidized branded cups, a stronger café identity, and new revenue — all from cups you're already using every day.
      </p>

    </div>

    {/* Cups */}
    <div className="relative mt-24">

      {/* Left Line */}
      <div className="absolute left-[24%] top-[46%] hidden w-[140px] items-center lg:flex">
        <div className="h-px flex-1 bg-[#D4A62A]/40" />
        <div className="ml-3 size-3 rounded-full bg-[#D4A62A]" />
      </div>

      {/* Right Line */}
      <div className="absolute right-[24%] top-[46%] hidden w-[140px] items-center lg:flex">
        <div className="mr-3 size-3 rounded-full bg-[#D4A62A]" />
        <div className="h-px flex-1 bg-[#D4A62A]/40" />
      </div>

      <div className="grid items-end gap-10 lg:grid-cols-3">

        {/* LEFT CUP */}
        <div className="text-center">

          <span className="rounded-full border border-accent/30 px-5 py-2 text-xs tracking-[0.25em] text-accent">
            SIDE 01
          </span>

          <Image
            src={`${BASE_PATH}/cup-cafe.png`} 
            alt="Cafe Branding"
            width={320}
            height={650}
            className="mx-auto mt-10 drop-shadow-[0_50px_90px_rgba(0,0,0,.7)]"
          />

          <h3 className="mt-8 font-serif text-2xl  text-white">
            Café Branding
          </h3>

          <p className="mx-auto mt-2 max-w-xs text-white/65">
            Strengthen loyalty and create memorable café experiences.
          </p>

        </div>

        {/* CENTER CUP */}
        <div className="relative text-center">

          {/* QR Box */}
          <div className="absolute left-1/2 top-0 z-30 -translate-x-1/2 rounded-[10px] border border-[#D4A62A]/20 bg-black/60 px-4 py-4 backdrop-blur-xl">

            <p className="text-[11px] tracking-[0.3em] text-accent">
              SIDE 02
            </p>

            <p className="mt-2 font-serif text-white">
              Local Business Ads
            </p>

          </div>

          {/* Table Shadow */}
          <div className="absolute bottom-6 left-1/2 h-10 w-[380px] -translate-x-1/2 rounded-full bg-black/60 blur-2xl" />

          <Image
            src={`${BASE_PATH}/cup-business.png`} 
            alt="Business Advertising"
            width={520}
            height={900}
            className="
              relative z-20
              mx-auto
              pt-14
              drop-shadow-[0_70px_120px_rgba(0,0,0,.8)]
              transition-transform
              duration-700
              hover:scale-105
            "
          />

        </div>

        {/* RIGHT CUP */}
        <div className="text-center">

          <span className="rounded-full border border-accent/30 px-5 py-2 text-xs tracking-[0.25em] text-accent">
            SIDE 03
          </span>

          <Image
            src={`${BASE_PATH}/cup-offer.png`} 
            alt="Customer Offers"
            width={320}
            height={650}
            className="mx-auto mt-10 drop-shadow-[0_50px_90px_rgba(0,0,0,.7)]"
          />

          <h3 className="mt-8 font-serif text-2xl text-white">
            Customer Offers
          </h3>

          <p className="mx-auto mt-2 max-w-xs text-white/65">
            QR codes and special offers drive customer engagement.
          </p>

        </div>

      </div>

    </div>

    {/* Statistics */}
    <div className="mt-24 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

      <div className="rounded-[10px] border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl">

        <Coffee className="mx-auto size-8 text-accent" />

        <h3 className="mt-3 font-serif text-4xl text-white">
          100+
        </h3>

        <p className="mt-2 text-white/60">
          Partner Cafés
        </p>

      </div>

      <div className="rounded-[10px] border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl">

        <Megaphone className="mx-auto size-8 text-accent" />

        <h3 className="mt-3 font-serif text-4xl text-white">
          250K+
        </h3>

        <p className="mt-2 text-white/60">
          Monthly Reach
        </p>

      </div>

      <div className="rounded-[10px] border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl">

        <ScanLine className="mx-auto size-8 text-accent" />

        <h3 className="mt-3 font-serif text-4xl text-white">
          85%
        </h3>

        <p className="mt-2 text-white/60">
          Brand Recall
        </p>

      </div>

      <div className="rounded-[10px] border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl">

        <Users className="mx-auto size-8 text-accent" />

        <h3 className="mt-3 font-serif text-4xl text-white">
          48
        </h3>

        <p className="mt-2 text-white/60">
          Melbourne Areas
        </p>

      </div>

    </div>

  </div>

</section>


      {/* Experience */}
      <section className="bg-secondary/80 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">OUR EXPERIENCE</p>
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
    <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
      BENEFITS OF MARKETING WITH US
    </p>

    <h2 className="mt-6 font-serif text-3xl text-foreground md:text-4xl">
      Turning every sip into
      <span className="italic text-accent"> Brand Visibility</span>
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
          <span className="font-serif text-4xl text-foreground">
            01
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h3 className="mt-6 font-serif text-3xl text-foreground">
          Join our café network
        </h3>

        <p className="mt-5 leading-relaxed text-muted-foreground">
         We only partner with a limited number of cafés per area, so your café gets exclusive access to premium branded cups and brand campaigns — without competing with every other café on the block.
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
         src={`${BASE_PATH}/join-network.png`} 
          alt="Join our café network"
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
          src={`${BASE_PATH}/premium-cup.png`} 
          alt="Free premium cups"
          width={800}
          height={500}
          className="h-[340px] w-full rounded-[18px] object-cover"
        />
      </div>

      <div className="order-1 lg:order-2">

        <div className="flex items-center gap-4">
          <span className="font-serif text-4xl text-foreground">
            02
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h3 className="mt-6 font-serif text-3xl text-foreground">
          Free premium cups, zero hassle
        </h3>

        <p className="mt-5 leading-relaxed text-muted-foreground">
         Your everyday takeaway cups are upgraded to high-quality branded cups at no cost to you — no change to your ordering, no extra work for your staff.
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
          <span className="font-serif text-4xl text-foreground">
            03
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h3 className="mt-6 font-serif text-3xl text-foreground">
          New customers, no extra marketing
        </h3>

        <p className="mt-5 leading-relaxed text-muted-foreground">
          Every cup your café serves becomes a small piece of local advertising your customers carry through their day — helping your café get noticed too.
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
          src={`${BASE_PATH}/new-customer.png`} 
          alt="New customers, no extra marketing"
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
     src={`${BASE_PATH}/earn.png`} 
      alt="Earn from every cup"
      width={800}
      height={500}
      className="h-[340px] w-full rounded-[18px] object-cover"
    />
  </div>

  <div className="order-1 lg:order-2">

    <div className="flex items-center gap-4">
      <span className="font-serif text-4xl text-foreground">
        04
      </span>
      <div className="h-px flex-1 bg-border" />
    </div>

    <h3 className="mt-6 font-serif text-3xl text-foreground">
      Earn from every cup
    </h3>

    <p className="mt-5 leading-relaxed text-muted-foreground">
     Cafés in our network can earn ongoing revenue share simply by serving the cups they're already using — with no upfront cost.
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
