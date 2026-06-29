import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Brands } from "@/components/brands"
import { HowItWorks } from "@/components/how-it-works"
import { WhoWeServe } from "@/components/who-we-serve"
import { Services } from "@/components/services"
import { Testimonials } from "@/components/testimonials"
import { InstagramGallery } from "@/components/instagram-gallery"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <Brands />
      <HowItWorks />
      <WhoWeServe />
      <Services />
      <Testimonials />
      <InstagramGallery />
      <Cta />
      <SiteFooter />
    </main>
  )
}
