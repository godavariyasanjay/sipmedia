import type { Metadata } from "next"
import Image from "next/image"
import { SiteHeader } from "@/components/site-header"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"
import { projects } from "@/lib/work"

export const metadata: Metadata = {
  title: "Work | Sip Media Agency",
  description: "Bringing brands to life with intentional design. Explore our branding and design work.",
}

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      <section className="mx-auto max-w-screen-2xl px-6 pb-8 pt-10 md:px-10 md:pb-16 md:pt-16">
        <h1 className="text-balance font-serif text-4xl leading-[1.1] text-foreground md:text-6xl lg:text-7xl">
          Bringing brands to life
          <br />
          with intentional design.
        </h1>
      </section>

      <section className="mx-auto max-w-screen-2xl px-6 pb-16 md:px-10 md:pb-24">
        <div className="border-t border-foreground/20 pt-4">
          <p className="text-xs font-medium tracking-widest text-foreground/70">OUR WORK</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="group">
              <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${project.bg}`}>
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={`${project.title} branding project`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <p className="text-[0.7rem] font-medium tracking-widest text-foreground/60">
                  {project.category.toUpperCase()}
                </p>
                <span className="rounded-full border border-foreground/30 px-2.5 py-0.5 text-[0.65rem] tracking-wide text-foreground/70">
                  {project.tag}
                </span>
              </div>
              <h2 className="mt-1 font-serif text-2xl text-foreground">{project.title}</h2>
            </article>
          ))}
        </div>
      </section>

      <Cta />
      <SiteFooter />
    </main>
  )
}
