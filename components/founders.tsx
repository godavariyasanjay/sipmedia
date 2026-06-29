"use client"

import { useState } from "react"
import Image from "next/image"
import { BASE_PATH } from "@/lib/path"

const founders = [
  {
    id: 0,
    name: "Pary Gohil",
    role: "Founder & Growth Strategist",
    image: `${BASE_PATH}/logos/founder-pary.jpg`, 
    title:
      "Transforming everyday coffee moments into meaningful brand connections.",
    content:
      "Sip Media was founded with a vision to create a new advertising channel that feels natural, memorable, and effective. By turning everyday coffee cups into premium brand experiences, Pary helps businesses connect with customers in places where real attention exists.",
  },
  {
    id: 1,
    name: "Jitendra Raichura",
    role: "Co-Founder & Partnerships Lead",
    image: `${BASE_PATH}/logos/founder-jitendra.jpg`, 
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
    <section className="mx-auto max-w-screen-2xl px-6 py-10 md:px-10 md:py-12">
      
      <div className="border-t border-foreground/20 pt-4">
        <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
          MEET OUR FOUNDER
        </p>
      </div>
       {/* Heading */}
        <div className="mb-16">
          <h2 className="mt-6 font-serif text-3xl text-foreground md:text-5xl">
            Meet the Visionaries
            <br />
            Behind Sip Media.
          </h2>
        </div>


      <div className="mx-auto max-w-screen-2xl">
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
              src={`${BASE_PATH}/pary.png`} 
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
              src={`${BASE_PATH}/jitendra.png`} 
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

    </section>
  )
}