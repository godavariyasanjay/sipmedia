import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { projects } from "@/lib/work"

const spans = ["md:col-span-5", "md:col-span-3", "md:col-span-2", "md:col-span-2"]

export function FeaturedWork() {
  const featured = projects.slice(0, 4)

  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
      <div className="border-t border-foreground/20 pt-4">
        <p className="text-xs font-medium tracking-widest text-foreground/70">FEATURED WORK</p>
      </div>

      <div className="relative mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-12">
        {featured.map((project, i) => (
          <article key={project.title} className={`group ${spans[i]}`}>
            <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${project.bg}`}>
              <Image
                src={project.image || "/placeholder.svg"}
                alt={`${project.title} branding project`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
            <div className="mt-4 flex items-center gap-3">
              <p className="text-[0.7rem] font-medium tracking-widest text-foreground/60">
                {project.category.toUpperCase()}
              </p>
              <span className="rounded-full border border-foreground/30 px-2.5 py-0.5 text-[0.65rem] tracking-wide text-foreground/70">
                {project.tag}
              </span>
            </div>
            <h3 className="mt-1 font-serif text-xl text-foreground">{project.title}</h3>
          </article>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 rounded-full border border-foreground/40 px-6 py-3 text-xs font-medium tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          VIEW ALL PROJECTS
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
