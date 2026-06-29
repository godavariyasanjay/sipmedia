"use client"

import Image from "next/image"
import { ArrowRight, Store, Megaphone, Coffee } from "lucide-react"
import Link from "next/link";
import { BASE_PATH } from "@/lib/path"

const services = [
  {
    title: "CAFE PARTNERSHIPS",
    description:
      "We partner with premium cafés to bring your brand closer to the right audience.",
    icon: Store,
  },
  {
    title: "BRAND CAMPAIGNS",
    description:
      "Targeted coffee cup advertising campaigns that build awareness and drive results.",
    icon: Megaphone,
  },
  {
    title: "CREATIVE & CUP DESIGN",
    description:
      "Eye-catching cup designs that turn every sip into a brand experience.",
    icon: Coffee,
  },
]

const cards = [
  {
    title: "ENGAGE",
    description:
      "Build meaningful connections with your audience through engaging coffee cup advertising.",
    image: `${BASE_PATH}/service-1.png`,
    dark: true,
  },
  {
    title: "PROMOTE",
    description:
      "Promote your brand effectively with high-visibility campaigns on premium coffee cups.",
    image: `${BASE_PATH}/service-2.png`,
    dark: false,
  },
  {
    title: "NETWORK",
    description:
      "Connect with cafés and communities across Melbourne and grow your brand presence.",
    image: `${BASE_PATH}/service-3.png`,
    dark: true,
  },
]

export function Services() {

  return (
    <section id="process" className="mx-auto max-w-screen-2xl px-6 py-20 md:px-10 md:py-28">
      <div className="border-t border-foreground/20 pt-4">
        <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">WHAT WE DO</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="font-serif text-4xl text-foreground md:text-5xl">Our services</h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
            From café onboarding to campaign design, we manage every touchpoint of your coffee cup advertising program.
          </p>
          <Link
            href={`${BASE_PATH}/cafe-partnership`}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-foreground/40 px-6 py-3 text-xs font-medium tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            BECOME A PARTNER
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-8">

  {services.map((service) => {
    const Icon = service.icon

    return (
      <div
        key={service.title}
        className="
          flex items-start justify-between gap-5
          border-b border-foreground/15
          pb-5
        "
      >
        <div className="flex gap-5">

          {/* Icon */}
          <div className="mt-1 w-7 shrink-0">
  <Icon
    className="size-6 text-foreground"
    aria-hidden="true"
  />
</div>

          {/* Content */}
          <div>
            <h3 className="text-sm font-medium tracking-widest text-foreground">
              {service.title}
            </h3>

            <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">
              {service.description}
            </p>
          </div>

        </div>

        {/* <ArrowRight
          className="mt-3 size-6 shrink-0 text-foreground"
          aria-hidden="true"
        /> */}
      </div>
    )
  })}

</div>
      </div>
         <div className="mt-15 grid gap-6 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="
              overflow-hidden rounded-[15px]
              border border-foreground/10
              bg-card
              transition-all
              duration-500
              hover:-translate-y-2
              hover:shadow-xl
            "
          >
            <div className="relative h-[320px]">
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover"
              />
            </div>

            <div
              className="bg-foreground text-white p-8">
              <h3 className="font-serif text-2xl leading-none tracking-wide">
                {card.title}
              </h3>

              <p className="mt-4 leading-relaxed opacity-90">
                {card.description}
              </p>

              <div className="mt-2 flex justify-end">
                <ArrowRight className="size-6" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
