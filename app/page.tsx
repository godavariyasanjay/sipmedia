import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { FeaturedWork } from "@/components/featured-work"
import { WhoWeServe } from "@/components/who-we-serve"
import { Expertise } from "@/components/expertise"
import { Testimonials } from "@/components/testimonials"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <FeaturedWork />
      <WhoWeServe />
      <Expertise />
      <Testimonials />
      <Cta />
      <SiteFooter />
    </main>
  )
}
