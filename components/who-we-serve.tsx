export function WhoWeServe() {
  return (
    <section
      id="about"
      className="bg-secondary px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-5xl text-center">

        <div className="flex items-center justify-center gap-3">
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="text-foreground"
  >
    <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
  </svg>

  <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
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