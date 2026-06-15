import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact | Slow Down Creative",
  description: "Big ideas start with a conversation. Let's chat about your next project.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-20">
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
                href="mailto:hello@slowdowncreative.com"
                className="text-foreground underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                hello@slowdowncreative.com
              </a>
              .
            </p>
          </div>

          <div className="rounded-3xl border border-foreground/10 bg-card p-8 md:p-10">
            <ContactForm />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
