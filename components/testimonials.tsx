"use client"
import Image from "next/image"
import { useState } from "react"
import { BASE_PATH } from "@/lib/path"

const testimonials = [
  {
    quote:
      "SipMedia helped us reach local customers in a way traditional advertising never could. The branded coffee cups created genuine conversations inside our café and delivered real visibility for our business.",
    author: "SARAH MITCHELL",
    role: "OWNER, MELBOURNE CAFÉ GROUP",
  },
  {
    quote:
      "The SipMedia team made the entire process effortless—from design and production to campaign execution. Their attention to detail and premium approach elevated both our brand and our customer experience.",
    author: "DANIEL ROBERTS",
    role: "MARKETING DIRECTOR, LOCAL LIFESTYLE BRAND",
  },
  {
    quote:
      "Partnering with SipMedia brought new opportunities to our café while maintaining our premium identity. The campaigns felt authentic, and our customers genuinely engaged with the branded cup experience.",
    author: "EMMA COLLINS",
    role: "OWNER, SPECIALTY COFFEE CAFÉ",
  },
]

export function Testimonials() {
  const [active, setActive] = useState(0)
  const current = testimonials[active]

  return (
    <section className="mx-auto max-w-screen-2xl px-6 pb-8 md:px-10">
      
      <div className="border-t border-foreground/20 pt-4">
        <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">TESTIMONIALS</p>
      </div>
<div className="mx-auto mt-10 grid  gap-16 lg:grid-cols-[1.3fr_500px] lg:items-center">
      <div className="mt-10 max-w-3xl">
        <blockquote className="text-balance font-serif text-xl italic leading-relaxed text-foreground sm:text-2xl md:text-3xl">
          {"\u201C"}
          {current.quote}
          {"\u201D"}
        </blockquote>

        <div className="mt-8 flex " aria-hidden="true">
          <span className="block h-3 w-6 rounded-b-full bg-foreground" />
        </div>

        <p className="mt-6 text-xs font-medium tracking-widest text-foreground">
          {current.author} - {current.role}
        </p>

        <div className="mt-8 flex items-center  gap-2">
          {testimonials.map((t, index) => (
            <button
              key={t.author}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show testimonial from ${t.author}`}
              className={`size-2.5 rounded-full transition-colors ${
                active === index ? "bg-foreground" : "bg-foreground/25 hover:bg-foreground/50"
              }`}
            />
          ))}
        </div>
      </div>
       {/* Right Side Image */}
  <div className="relative overflow-hidden rounded-[10px]">
 <Image
        src={`${BASE_PATH}/testimonial.png`}
        alt="SipMedia Cups"
        width={500}
        height={400}
        priority
        className="
           h-auto
      w-full
      rounded-[10px]
      object-cover"
      />
    

    {/* Optional gradient */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
  </div>
</div>
    </section>
  )
}
