"use client"

import { useState } from "react"
import { ArrowRight, ChevronDown, Sparkles, Layers, Compass } from "lucide-react"

const services = [
  {
    icon: Sparkles,
    title: "BRAND IDENTITY",
    description:
      "A strong brand starts with strategy. We craft thoughtful visual identities that not only look beautiful but also align with your business goals and resonate with your audience.",
    includes: ["Brand Audit", "Competitor Audit", "Logo System", "Visual Identity", "Brand Guidelines"],
  },
  {
    icon: Layers,
    title: "BRAND EXECUTION",
    description:
      "We bring your brand to life across every touchpoint, ensuring consistency and impact from packaging to digital experiences.",
    includes: ["Packaging Design", "Web Design", "Social Templates", "Print Collateral", "Art Direction"],
  },
  {
    icon: Compass,
    title: "CREATIVE DIRECTION",
    description:
      "Strategic creative guidance that keeps your brand cohesive and intentional as it grows and evolves over time.",
    includes: ["Campaign Concepts", "Photo Direction", "Content Strategy", "Brand Evolution"],
  },
]

export function Expertise() {
  const [open, setOpen] = useState(0)

  return (
    <section id="process" className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
      <div className="border-t border-foreground/20 pt-4">
        <p className="text-xs font-medium tracking-widest text-foreground/70">WHAT WE DO</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="font-serif text-4xl text-foreground md:text-5xl">Expertise</h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
            From crafting unique identities to executing seamless brand applications, we bring your
            vision to life across every touchpoint.
          </p>
          <a
            href="#process"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-foreground/40 px-6 py-3 text-xs font-medium tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            VIEW OUR PROCESS
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        <div>
          {services.map((service, index) => {
            const isOpen = open === index
            const Icon = service.icon
            return (
              <div key={service.title} className="border-b border-foreground/20">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-4">
                    <Icon className="size-5 text-foreground" aria-hidden="true" />
                    <span className="text-sm font-medium tracking-widest text-foreground">
                      {service.title}
                    </span>
                  </span>
                  <ChevronDown
                    className={`size-5 shrink-0 text-foreground transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-md leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <p className="mt-5 text-xs font-semibold tracking-widest text-foreground/70">
                      TYPICALLY INCLUDES:
                    </p>
                    <ul className="mt-2 space-y-1">
                      {service.includes.map((item) => (
                        <li key={item} className="font-serif text-foreground">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
