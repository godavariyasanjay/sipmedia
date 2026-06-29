import { ArrowRight } from "lucide-react"
import Image from "next/image";
import Link from "next/link";
import { BASE_PATH } from "@/lib/path"

export function Hero() {
  return (
    <section className="overflow-hidden px-6 pb-16 pt-12 md:px-10 md:pb-18 md:pt-14">

   {/* Decorative Shapes */}
<div className="pointer-events-none absolute inset-0 overflow-hidden">

  {/* Left top */}
  <div className="
    absolute left-30 top-28
    h-15 w-8
    rounded-full
    bg-accent/10
    rotate-12
    animate-float-slow
  " />

  {/* Left center */}
  <div className="
    absolute left-50 top-[55%]
    h-15 w-8
    rounded-full
    bg-accent/10
    -rotate-12
    animate-float
  " />

  {/* Right top */}
  <div className="
    absolute right-40 top-36
    h-15 w-8
    rounded-full
    bg-accent/10
    rotate-6
    animate-float-slow
  " />

  {/* Right middle */}
  <div className="
    absolute right-30 top-[50%]
    h-15 w-8
    rounded-full
    bg-accent/10
    -rotate-12
    animate-float
  " />

  {/* Bottom left */}
  <div className="
    absolute bottom-24 left-40
   h-15 w-8
    rounded-full
    bg-accent/10
    rotate-45
    animate-float-slow
  " />

  {/* Bottom right */}
  <div className="
    absolute bottom-20 right-50
    h-15 w-8
    rounded-full
    bg-accent/10
    -rotate-45
    animate-float
  " />

</div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <h1 className="text-balance font-serif text-4xl leading-[1.2] text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
  <span className="font-black">
    Coffee Cup Advertising
  </span>{" "}
    that connects Melbourne's
  <br />
  <span className="text-accent">local brands with everyday customers.</span>
</h1>

        {/* Hero Image */}
    <div className="mt-8 flex justify-center">
      <Image
        src={`${BASE_PATH}/hero-caffe.png`}
        alt="SipMedia Cups"
        width={1500}
        height={450}
        priority
        className="
           h-auto
      w-full
      rounded-[10px]
      object-cover"
      />
    </div>

        <p className="mx-auto mt-5 leading-relaxed">Put your brand directly into customers' hands through premium cafés across Melbourne.</p>
        <div className="mt-6 flex items-center justify-center gap-6">
          <Link
            href={`${BASE_PATH}/contact`}
            className="rounded-full border border-foreground/40 px-7 py-3 text-xs font-medium tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
           CONTACT
         </Link>
          <Link
            href={`${BASE_PATH}/cafe-partnership`}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-foreground transition-opacity hover:opacity-70"
          >
            BECOME A PARTNER
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>

  )
}
