import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Image from "next/image";
import { BASE_PATH } from "@/lib/path"

export function Cta() {
  return (
    <section id="contact" className="mx-auto max-w-screen-2xl px-6 py-12 md:px-10">
  <div className="border-t border-foreground/20 pt-16" />

  <div className="relative overflow-hidden rounded-[15px] border border-[#D4A62A]/10 bg-foreground">
    <div className="relative grid items-center gap-8 px-8 py-10 md:grid-cols-2 md:px-14">

      {/* LEFT */}
      <div>

        <p className="mb-4 text-[11px] font-semibold tracking-[0.25em] text-white uppercase">
          Ready To Get Started?
        </p>

        <h2 className="max-w-xl font-serif text-4xl leading-[1.05] text-white md:text-5xl">
          Let&apos;s put your brand
          <br />
          in someone&apos;s hands,
          <br />
          one cup at a time.
        </h2>

        <Link
          href={`${BASE_PATH}/cafe-partnership`}
          className="
            mt-8
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-foreground/20
            bg-secondary
            px-7
            py-3
            text-xs
            font-medium
            tracking-widest
            text-foreground
            backdrop-blur
            transition-all
            hover:bg-white
          "
        >
          PARTNER WITH US
          <ArrowRight className="size-3.5" />
        </Link>

      </div>

      {/* RIGHT */}
      <div className="relative hidden md:flex items-center justify-center">

        {/* Glow Behind Cup */}
        <div className="absolute h-52 w-52 rounded-full bg-[#D4A62A]/20 blur-3xl" />

        {/* Floating Cup */}
        <Image
          src={`${BASE_PATH}/cta.png`} 
          alt="Sip Media Coffee Cup"
          width={500}
          height={450}
          className="mx-auto"
        />

        {/* Floating Stat */}
        <div className="absolute left-0 top-10 rounded-[15px] bg-white px-5 py-4 shadow-xl backdrop-blur">
          <p className="text-[10px] tracking-[0.2em] text-muted-foreground">
            MONTHLY REACH
          </p>
          <p className="font-serif text-2xl">250K+</p>
        </div>

        {/* Floating Stat */}
        <div className="absolute right-0 bottom-8 rounded-[15px] bg-white px-5 py-4 shadow-xl backdrop-blur">
          <p className="text-[10px] tracking-[0.2em] text-muted-foreground">
            PARTNER CAFÉS
          </p>
          <p className="font-serif text-2xl">100+</p>
        </div>

      </div>

    </div>
  </div>
</section>
  )
}
