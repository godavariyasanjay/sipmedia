import Image from "next/image";
import { ArrowRight } from "lucide-react"
import Link from "next/link";
import { BASE_PATH } from "@/lib/path"

const steps = [
  {
    number: "01",
    label: "STEP 01",
    title: "Your Brand",
    image: `${BASE_PATH}/process-brand.png`,
    description:
      "We learn about your business, audience, campaign goals, and ideal customer profile.",
    stat1: "Campaign Goals",
    stat2: "Target Audience",
  },
  {
    number: "02",
    label: "STEP 02",
    title: "Branded Cups",
    image: `${BASE_PATH}/process-cup.png`,
    description:
      "Your logo, offer, QR code, or campaign message is printed directly onto premium takeaway cups.",
    stat1: "Custom Design",
    stat2: "QR Enabled",
  },
  {
    number: "03",
    label: "STEP 03",
    title: "Premium Cafés",
    image: `${BASE_PATH}/process-cafe.png`,
    description:
      "Cups are distributed through carefully selected cafés and hospitality venues that attract your target audience.",
    stat1: "Premium Venues",
    stat2: "Local Reach",
  },
  {
    number: "04",
    label: "STEP 04",
    title: "Real Customers",
    image: `${BASE_PATH}/process-customer.png`,
    description:
      "Customers carry your brand throughout their day, creating memorable impressions and real-world engagement.",
    stat1: "Brand Recall",
    stat2: "Customer Reach",
  },
]
export function HowItWorks() {
  return (
    <section className="mx-auto max-w-screen-2xl px-6 py-16 md:px-10 md:py-20">

  {/* Section Header */}
  <div className="border-t border-foreground/20 pt-4">
    <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
      HOW IT WORKS
    </p>
  </div>

  <div className="mt-10 max-w-2xl">
    <h2 className="font-serif text-4xl text-foreground md:text-5xl">
      From Campaign Strategy
      <br />
      to Coffee Cup in Hand.
    </h2>

    <p className="mt-5 leading-relaxed text-muted-foreground">
      Every campaign follows a simple process designed to place your
      brand into meaningful everyday coffee moments.
    </p>
  </div>
  {/* Steps */}
<div className="mt-20">

  <div className="grid items-stretch gap-2 xl:grid-cols-[1fr_70px_1fr_70px_1fr_70px_1fr]">

    {/* STEP 01 */}
    <div className="group rounded-[10px] border bg-background p-3 shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)]">

      <div className="overflow-hidden rounded-[8px]">
        <Image
          src={`${BASE_PATH}/process-brand.png`}  
          alt="Your Brand"
          width={500}
          height={600}
          className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>

      <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.10em] text-foreground">
        STEP 01
      </p>

      <h3 className="mt-1 font-serif text-2xl text-foreground">
        Your Brand
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        We learn about your business, audience, campaign goals and ideal
        customer profile.
      </p>

    </div>

    {/* ARROW 1 */}
    <div className="hidden xl:flex items-center justify-center">

      <div className="relative flex items-center">

        <div className="h-px w-5 bg-[#D4A62A]/30" />

        <div className="
          flex size-12 items-center justify-center
          rounded-full
          border border-[#D4A62A]]
        ">
          <ArrowRight className="size-5 text-[#D4A62A]" />
        </div>

        <div className="h-px w-5 bg-[#D4A62A]/30" />

      </div>

    </div>

    {/* STEP 02 */}
    <div className="group rounded-[10px] border bg-background p-3 shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)]">

      <div className="overflow-hidden rounded-[8px]">
        <Image
          src={`${BASE_PATH}/process-cup.png`} 
          alt="Branded Cups"
          width={500}
          height={600}
          className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>

      <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.10em] text-foreground">
        STEP 02
      </p>

      <h3 className="mt-1 font-serif text-2xl text-foreground">
        Branded Cups
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Your logo, QR code, offer, or campaign artwork is printed directly
        onto premium takeaway cups.
      </p>

    </div>

    {/* ARROW 2 */}
    <div className="hidden xl:flex items-center justify-center">

      <div className="relative flex items-center">

        <div className="h-px w-5 bg-[#D4A62A]/30" />

        <div className="
          flex size-12 items-center justify-center
          rounded-full
          border border-[#D4A62A]]
        ">
          <ArrowRight className="size-5 text-[#D4A62A]" />
        </div>

        <div className="h-px w-5 bg-[#D4A62A]/30" />

      </div>

    </div>

    {/* STEP 03 */}
    <div className="group rounded-[10px] border bg-background p-3 shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)]">

      <div className="overflow-hidden rounded-[8px]">
        <Image
         src={`${BASE_PATH}/process-cafe.png`}
          alt="Premium Cafés"
          width={500}
          height={600}
          className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>

      <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.10em] text-foreground">
        STEP 03
      </p>

      <h3 className="mt-1 font-serif text-2xl text-foreground">
        Premium Cafés
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Cups are distributed through carefully selected cafés and hospitality
        venues that attract your target audience.
      </p>

    </div>

    {/* ARROW 3 */}
    <div className="hidden xl:flex items-center justify-center">

      <div className="relative flex items-center">

        <div className="h-px w-5 bg-[#D4A62A]/30" />

        <div className="flex size-12 items-center justify-center
          rounded-full
          border border-[#D4A62A]]
        ">
          <ArrowRight className="size-5 text-[#D4A62A]" />
        </div>

        <div className="h-px w-5 bg-[#D4A62A]/30" />

      </div>

    </div>

    {/* STEP 04 */}
    <div className="group rounded-[10px] border bg-background p-3 shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)]">

      <div className="overflow-hidden rounded-[8px]">
        <Image
        src={`${BASE_PATH}/process-customer.png`}
          alt="Real Customers"
          width={500}
          height={600}
          className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>

      <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.10em] text-foreground">
        STEP 04
      </p>

      <h3 className="mt-1 font-serif text-2xl text-foreground">
        Real Customers
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Customers carry your brand throughout their day, creating memorable
        impressions and real-world engagement.
      </p>

    </div>

  </div>

</div>

<div className="mt-12 flex justify-center">
        <Link
          href={`${BASE_PATH}/how-it-works`}
          className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-6 py-3 text-xs font-medium tracking-widest text-foreground transition-all duration-300 hover:bg-foreground hover:text-background"
        >
          READ MORE
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

</section>

  )
}
