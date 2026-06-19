import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/work";

export function FeaturedWork() {
  const featured = projects.slice(0, 4);

  return (
    <section
      id="work"
      className="mx-auto max-w-screen-2xl px-6 py-16 md:px-10 md:py-20"
    >
      <div className="border-t border-foreground/20 pt-4">
        <p className="text-xs font-medium tracking-widest text-foreground/70">
          FEATURED CAMPAIGNS
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((project) => {
          const Stat1Icon = project.stat1Icon;
          const Stat2Icon = project.stat2Icon;

          return (
            <article
              key={project.title}
              className="group overflow-hidden rounded-[18px] border border-black/10 bg-transparent transition-all duration-300 hover:-translate-y-1 hover:border-black/20"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[18px]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>

              {/* Content */}
              <div className="px-4 py-3">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] ${
                      project.category === "Local Retail"
                        ? "bg-green-100 text-green-800"
                        : project.category === "QR Campaign"
                        ? "bg-amber-100 text-amber-800"
                        : project.category === "Non-Profit"
                        ? "bg-rose-100 text-rose-800"
                        : project.category === "Healthcare Campaign"
                        ? "bg-violet-100 text-violet-800"
                        : "bg-stone-100 text-stone-700"
                    }`}
                  >
                    {project.category}
                  </span>

                  <span className="rounded-full border border-black/10 bg-white/40 px-2 py-0.5 text-[9px] tracking-wide text-foreground/70 backdrop-blur-sm">
                    {project.tag}
                  </span>
                </div>

                <h3 className="font-serif text-[1.15rem] leading-[1.15] tracking-[-0.02em] text-foreground md:text-[1.75rem]">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-foreground/70">
                  {project.description}
                </p>

                {/* Stats */}
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-black/10 pt-3">
                  <div className="flex items-start gap-2">
                    <Stat1Icon className="mt-1 h-3.5 w-3.5 shrink-0 text-[#CD902F]" />

                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        {project.stat1}
                      </p>

                      <p className="text-[11px] text-foreground/60">
                        {project.stat1Label}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Stat2Icon className="mt-1 h-3.5 w-3.5 shrink-0 text-[#CD902F]" />

                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        {project.stat2}
                      </p>

                      <p className="text-[11px] text-foreground/60">
                        {project.stat2Label}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-6 py-3 text-xs font-medium tracking-widest text-foreground transition-all duration-300 hover:bg-foreground hover:text-background"
        >
          VIEW ALL CAMPAIGNS
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}