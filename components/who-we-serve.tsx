export function WhoWeServe() {
  return (
    <section
      id="about"
      className="bg-secondary px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-5xl text-center">

        <div className="flex items-center justify-center gap-2">
          <span
            className="size-1.5 rounded-full bg-[#D4A62A]"
            aria-hidden="true"
          />
          <p className="text-xs font-medium tracking-widest text-foreground/70">
            WHO WE SERVE
          </p>
        </div>

        <p className="mx-auto mt-8 max-w-4xl text-balance font-serif text-2xl leading-snug text-foreground sm:text-3xl md:text-4xl">
          We connect local cafés, growing brands, and everyday coffee drinkers
          — creating advertising that feels like part of the morning, not an
          interruption.
        </p>

      </div>
    </section>
  )
}