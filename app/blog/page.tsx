import type { Metadata } from "next"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Blog | Slow Down Creative",
  description:
    "Stories, ideas, and creative sparks. The latest studio news, insights, and everything that inspires us.",
}

const posts = [
  {
    tag: "PRESS",
    title: "Partnering with Ambio Branding for Saint Paul Public Library",
    image: "/blog/library-partnership.png",
  },
  {
    tag: "PRESS",
    title: "Read about our work in Communication Arts",
    image: "/blog/communication-arts.png",
  },
  {
    tag: "PRESS",
    title: "Come Hear Us Speak at Design Camp 2025",
    image: "/blog/design-camp.png",
  },
]

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      <section className="mx-auto max-w-7xl px-6 pb-10 pt-10 md:px-10 md:pb-16 md:pt-16">
        <h1 className="text-balance font-serif text-4xl leading-[1.1] text-foreground md:text-6xl lg:text-7xl">
          Stories, Ideas, and
          <br />
          Creative Sparks.
        </h1>
        <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
          Read up on the latest studio news, insights, ideas, and everything that inspires us.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10 md:pb-24">
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <p className="mt-4 text-[0.7rem] font-medium tracking-widest text-foreground/60">
                {post.tag}
              </p>
              <h2 className="mt-2 flex items-start justify-between gap-3 font-serif text-2xl leading-snug text-foreground">
                <span className="text-pretty">{post.title}</span>
                <ArrowUpRight
                  className="mt-1 size-5 shrink-0 text-foreground/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </h2>
            </article>
          ))}
        </div>
      </section>

      <Cta />
      <SiteFooter />
    </main>
  )
}
