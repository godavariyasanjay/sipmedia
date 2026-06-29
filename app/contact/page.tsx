import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContactForm } from "@/components/contact-form"
import { Sparkles, MapPin, Phone, Mail, Clock, } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact SipMedia | Coffee Cup Advertising Melbourne",
  description: "Get in touch with SipMedia to start a coffee cup advertising campaign or partner your café. Reach our Melbourne team for pricing, partnerships, and support.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      <section className="bg-secondary py-20 md:py-28">

  <div className="mx-auto max-w-screen-2xl px-6 md:px-10">

    <div className="mx-auto max-w-5xl text-center">

      {/* Accent Dot */}
    <div className="mb-6 flex justify-center">
  <Sparkles className="h-6 w-6 text-foreground" />
</div>

      <h1 className="text-balance font-serif text-3xl leading-[1.1] text-foreground md:text-5xl lg:text-6xl">
        Big ideas start with
        <br />
        a conversation.
      </h1>

      <p className="mx-auto mt-5 max-w-xl leading-relaxed">
        Discover coffee cup advertising insights, campaign strategies,
        branding inspiration, café partnerships, and the latest updates
        from Sip Media.
      </p>

    </div>

  </div>

</section>


      <section className="mx-auto max-w-screen-2xl px-6 py-12 md:px-10 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h1 className="text-balance font-serif text-4xl leading-[1.1] text-foreground md:text-6xl">
              Big ideas start with
              <br />a conversation.
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              If you&apos;re ready to invest in thoughtful, high-quality design that supports your
              business growth, let&apos;s chat. Fill out the form here or email us directly at{" "}
              <a
                href="mailto:info@sipmedia.com.au"
                className="text-foreground underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                info@sipmedia.com.au
              </a>
              .
            </p>
            <div className="mt-10">

            {/* Address */}
            <div className="flex gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/20">
                <MapPin className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.25em] text-foreground uppercase">
                  Address
                </p>

                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Melbourne,
                  <br />
                  Victoria 3000, Australia
                </p>
              </div>
            </div>

            <div className="my-6 border-t border-black/8" />

            {/* Phone */}
            <div className="flex gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/20">
                <Phone className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.25em] uppercase">
                  Phone
                </p>

                <p className="mt-2 text-muted-foreground">
                  0423 755 877
                </p>
              </div>
            </div>

            <div className="my-6 border-t border-black/8" />

            {/* Email */}
            <div className="flex gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/20">
                <Mail className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.25em] uppercase">
                  Email
                </p>

                <p className="mt-2 text-muted-foreground">
                  info@sipmedia.com.au
                </p>
              </div>
            </div>

            <div className="my-6 border-t border-black/8" />

            {/* Hours */}
            <div className="flex gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/20">
                <Clock className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.25em] uppercase">
                  Business Hours
                </p>

                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Monday – Friday
                  <br />
                  9:00 AM – 5:00 PM
                </p>
              </div>
            </div>

          </div>
          </div>


          <div className="rounded-3xl border bg-secondary/20 border-foreground/10 bg-card p-8 md:p-10">
            <ContactForm />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
