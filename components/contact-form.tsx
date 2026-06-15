"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"

const fields = [
  { name: "name", label: "NAME", type: "text", required: true },
  { name: "email", label: "EMAIL ADDRESS", type: "email", required: true },
  { name: "company", label: "COMPANY", type: "text", required: true },
] as const

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-foreground/15 bg-secondary/40 p-10 text-center">
        <h2 className="font-serif text-2xl text-foreground">Thank you!</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          We&apos;ve received your message and will be in touch soon.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {fields.map((field) => (
        <div key={field.name} className="flex flex-col gap-2">
          <label
            htmlFor={field.name}
            className="text-xs font-medium tracking-widest text-foreground/70"
          >
            {field.label}
            {field.required && <span className="text-accent-foreground">*</span>}
          </label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            required={field.required}
            className="border-b border-foreground/30 bg-transparent py-2.5 text-foreground outline-none transition-colors focus:border-foreground"
          />
        </div>
      ))}

      <div className="flex flex-col gap-2">
        <label htmlFor="budget" className="text-xs font-medium tracking-widest text-foreground/70">
          BUDGET<span className="text-accent-foreground">*</span>
        </label>
        <select
          id="budget"
          name="budget"
          required
          defaultValue=""
          className="border-b border-foreground/30 bg-transparent py-2.5 text-foreground outline-none transition-colors focus:border-foreground"
        >
          <option value="" disabled>
            Select a range
          </option>
          <option value="6-10k">$6,000 - $10,000</option>
          <option value="10-20k">$10,000 - $20,000</option>
          <option value="20-40k">$20,000 - $40,000</option>
          <option value="40k+">$40,000+</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-xs font-medium tracking-widest text-foreground/70">
          MESSAGE<span className="text-accent-foreground">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="resize-none border-b border-foreground/30 bg-transparent py-2.5 text-foreground outline-none transition-colors focus:border-foreground"
        />
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center gap-2 self-start rounded-full bg-foreground px-8 py-3.5 text-xs font-medium tracking-widest text-background transition-opacity hover:opacity-85"
      >
        SEND MESSAGE
        <ArrowRight className="size-3.5" aria-hidden="true" />
      </button>
    </form>
  )
}
