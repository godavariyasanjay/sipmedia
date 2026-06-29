import { BASE_PATH } from "@/lib/path"

const logos = [
  `${BASE_PATH}/logos/pickleball.jpg`,
  `${BASE_PATH}/logos/radiance-wealth.jpg`,
  `${BASE_PATH}/logos/raya.jpg`,
  `${BASE_PATH}/logos/pickleball.jpg`,
  `${BASE_PATH}/logos/radiance-wealth.jpg`,
  `${BASE_PATH}/logos/raya.jpg`,
]

export function Brands() {
  return (
    <section className="w-full">
  <div className="mx-auto max-w-screen-2xl px-6 md:px-10">
    <div className="border-t border-foreground/15 pt-8">
      <p className="mb-10 text-center text-sm font-semibold tracking-[0.25em] text-foreground uppercase">
        Trusted by Premium Cafés & Local Brands
      </p>
    </div>
  </div>

  {/* Full Width Marquee */}
  <div className="relative overflow-hidden">
    {/* Fade edges */}
    <div className="absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-background to-transparent" />

    <div className="absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-background to-transparent" />

    {/* Marquee */}
    <div className="marquee flex">
      {[...logos, ...logos].map((logo, i) => (
        <div
          key={i}
          className="
            flex
            min-w-[220px]
            items-center
            justify-center
            px-10
          "
        >
          <img
            src={logo}
            alt=""
            className="
              h-20
              w-auto
              transition
              duration-300
              hover:scale-105
            "
          />
        </div>
      ))}
    </div>
  </div>
</section>

  )
}
