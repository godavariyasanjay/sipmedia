"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

const founders = [
  {
    id: 0,
    name: "Pary Gohil",
    role: "Founder & Growth Strategist",
    image: "/founder-pary.jpg",
    title:
      "Transforming everyday coffee moments into meaningful brand connections.",
    content:
      "Sip Media was founded with a vision to create a new advertising channel that feels natural, memorable, and effective. By turning everyday coffee cups into premium brand experiences, Pary helps businesses connect with customers in places where real attention exists.",
  },
  {
    id: 1,
    name: "Jitendra Raichura",
    role: "Co-Founder & Partnerships Lead",
    image: "/founder-jitendra.jpg",
    title:
      "Building the partnerships that power every successful Sip Media campaign.",
    content:
      "Jitendra focuses on developing strong relationships with cafés, hospitality venues, and local businesses. His expertise ensures every campaign reaches the right audience through carefully selected locations and trusted partnerships.",
  },
]

export function Founders() {
  const [activeFounder, setActiveFounder] = useState(0)

  const founder = founders[activeFounder]

  return (
    <section className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-screen-2xl px-6 md:px-10">

        {/* Heading */}
        <div className="mb-16">
          <p className="text-xs font-medium tracking-[0.2em] text-foreground/60">
           MEET OUR FOUNDER
          </p>

          <h2 className="mt-6 font-serif text-3xl text-foreground md:text-5xl">
            Meet the Visionaries
            <br />
            Behind Sip Media.
          </h2>
        </div>

        {/* Main Grid */}
        <div className="grid items-center gap-12 lg:grid-cols-[320px_1fr_320px]">

          {/* Left Founder */}
          <button
            onClick={() => setActiveFounder(0)}
            className="group text-left"
          >
            <div
              className={`overflow-hidden rounded-[28px] border transition-all duration-500 ${
                activeFounder === 0
                  ? "border-[#D4A62A]/50 shadow-[0_20px_60px_rgba(212,166,42,0.15)]"
                  : "border-border hover:border-[#D4A62A]/30"
              }`}
            >
              <Image
                src="/pary.png"
                alt="Pary Gohil"
                width={500}
                height={650}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="mt-5">
              <h3 className="font-serif text-2xl">
                Pary Gohil
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Founder & Growth Strategist
              </p>
            </div>
          </button>

          {/* Center Content */}
          <div className="relative px-4 lg:px-10">

            {/* Decorative Bean */}
            <div className="absolute -top-10 left-1/2 hidden h-16 w-8 -translate-x-1/2 rotate-12 rounded-full bg-[#D4A62A]/15 lg:block" />

            <p className="text-sm uppercase tracking-widest text-muted-foreground">
              {founder.role}
            </p>

            <h3 className="text-balance font-serif text-3xl leading-tight text-foreground md:text-4xl">
              {founder.title}
            </h3>

            <p className="mt-8 max-w-2xl leading-relaxed text-muted-foreground">
              {founder.content}
            </p>

            {/* Dots */}
            <div className="mt-10 flex items-center gap-3">
              {founders.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveFounder(index)}
                  className={`transition-all duration-300 ${
                    activeFounder === index
                      ? "h-3 w-8 rounded-full bg-[#D4A62A]"
                      : "h-3 w-3 rounded-full bg-border hover:bg-[#D4A62A]/40"
                  }`}
                />
              ))}
            </div>

            <button className="mt-10 inline-flex items-center gap-2 text-sm font-medium tracking-wide transition-all hover:gap-3">
              LEARN MORE
              <ArrowRight className="size-4" />
            </button>
          </div>

          {/* Right Founder */}
          <button
            onClick={() => setActiveFounder(1)}
            className="group text-left"
          >
            <div
              className={`overflow-hidden rounded-[28px] border transition-all duration-500 ${
                activeFounder === 1
                  ? "border-[#D4A62A]/50 shadow-[0_20px_60px_rgba(212,166,42,0.15)]"
                  : "border-border hover:border-[#D4A62A]/30"
              }`}
            >
              <Image
                src="/jitendra.png"
                alt="Jitendra Raichura"
                width={500}
                height={650}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="mt-5">
              <h3 className="font-serif text-2xl">
                Jitendra Raichura
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Co-Founder & Partnerships Lead
              </p>
            </div>
          </button>

        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute left-[10%] top-[50%] hidden h-10 w-10 rounded-full border border-[#D4A62A]/20 lg:block" />

      <div className="absolute right-[12%] top-[18%] hidden h-16 w-8 rotate-12 rounded-full bg-[#D4A62A]/10 lg:block" />

      <div className="absolute right-[20%] bottom-[12%] hidden h-8 w-8 rounded-full border border-[#D4A62A]/20 lg:block" />
    </section>
  )
}