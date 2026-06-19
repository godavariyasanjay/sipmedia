"use client"

import { useState } from "react"

const testimonials = [
  {
    quote:
      "Sip Media Agency isn't just a name—it reflects Ashley's mindful approach to design, where slowing down at the start leads to truly intentional, standout results. I would recommend her to anyone looking for meaningful, high-quality design.",
    author: "DANYEL O'CONNOR",
    role: "FORMER CEO OF CRAVINGS BY CHRISSY TIEGEN",
  },
  {
    quote:
      "Ashley's creativity and design is stellar. The team at the library appreciated her collaborative ways and ability to listen, reflect back, adapt, and stretch us to think differently. I strongly recommend Sip Media Agency for your creative and strategic needs!",
    author: "STACY OPITZ",
    role: "MARKETING MANAGER AT ST. PAUL PUBLIC LIBRARY",
  },
  {
    quote:
      "Our meetings ended up being my favorite of the entire process—I'd bring feedback and feelings from my cross-functional team and we would leave with a clear direction that was energizing, exciting, and strategically aligned. All while Ashley stuck to the creative concept and ensured cohesion. I can't wait to hire her again.",
    author: "ANGIE ANGER",
    role: "DIRECTOR OF MARKETING AT AMERICAN PUBLIC MEDIA",
  },
]

export function Testimonials() {
  const [active, setActive] = useState(0)
  const current = testimonials[active]

  return (
    <section className="mx-auto max-w-screen-2xl px-6 pb-8 md:px-10">
      <div className="border-t border-foreground/20 pt-4">
        <p className="text-xs font-medium tracking-widest text-foreground/70">TESTIMONIALS</p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl text-center">
        <blockquote className="text-balance font-serif text-xl italic leading-relaxed text-foreground sm:text-2xl md:text-3xl">
          {"\u201C"}
          {current.quote}
          {"\u201D"}
        </blockquote>

        <div className="mt-8 flex justify-center" aria-hidden="true">
          <span className="block h-3 w-6 rounded-b-full bg-foreground" />
        </div>

        <p className="mt-6 text-xs font-medium tracking-widest text-foreground">
          {current.author} - {current.role}
        </p>

        <div className="mt-8 flex items-center justify-center gap-2">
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
    </section>
  )
}
