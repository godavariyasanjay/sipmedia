export function WhoWeServe() {
  return (
    <section
      id="about"
      className="bg-secondary px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-foreground" aria-hidden="true" />
          <p className="text-xs font-medium tracking-widest text-foreground/70">WHO WE SERVE</p>
        </div>

        <p className="mt-8 text-balance font-serif text-2xl leading-snug text-foreground sm:text-3xl md:text-4xl">
          We create stunning visual solutions for marketing teams, forward-thinking brands, and
          purpose-driven organizations by helping them grow with intention.
        </p>
      </div>
    </section>
  )
}
