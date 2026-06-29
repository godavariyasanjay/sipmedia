"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  })

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault()

    setLoading(true)
    setError("")

    try {
      const response = await fetch(
        "https://pristinit.com/sipmedia/api/contact.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      )

      const data = await response.json()

      if (data.success) {
        setSubmitted(true)
      } else {
        setError("Something went wrong.")
      }
    } catch (err) {
      setError("Unable to send message.")
    }

    setLoading(false)
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-foreground/15 bg-secondary/40 p-10 text-center">
        <h2 className="font-serif text-2xl text-foreground">
          Thank you!
        </h2>

        <p className="mt-3 leading-relaxed text-muted-foreground">
          We've received your message and will be in touch soon.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6"
    >
      {/* NAME */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium tracking-widest text-foreground/70">
          NAME *
        </label>

        <input
          type="text"
          name="name"
          required
          value={form.name}
          onChange={handleChange}
          className="border-b border-foreground/30 bg-transparent py-2.5 text-foreground outline-none focus:border-foreground"
        />
      </div>

      {/* EMAIL */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium tracking-widest text-foreground/70">
          EMAIL ADDRESS *
        </label>

        <input
          type="email"
          name="email"
          required
          value={form.email}
          onChange={handleChange}
          className="border-b border-foreground/30 bg-transparent py-2.5 text-foreground outline-none focus:border-foreground"
        />
      </div>

      {/* COMPANY */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium tracking-widest text-foreground/70">
          COMPANY *
        </label>

        <input
          type="text"
          name="company"
          required
          value={form.company}
          onChange={handleChange}
          className="border-b border-foreground/30 bg-transparent py-2.5 text-foreground outline-none focus:border-foreground"
        />
      </div>

      {/* BUDGET */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium tracking-widest text-foreground/70">
          BUDGET *
        </label>

        <select
          name="budget"
          required
          value={form.budget}
          onChange={handleChange}
          className="border-b border-foreground/30 bg-transparent py-2.5 text-foreground outline-none focus:border-foreground"
        >
          <option value="">Select a range</option>
          <option value="6-10k">$6,000 - $10,000</option>
          <option value="10-20k">$10,000 - $20,000</option>
          <option value="20-40k">$20,000 - $40,000</option>
          <option value="40k+">$40,000+</option>
        </select>
      </div>

      {/* MESSAGE */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium tracking-widest text-foreground/70">
          MESSAGE *
        </label>

        <textarea
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={handleChange}
          className="resize-none border-b border-foreground/30 bg-transparent py-2.5 text-foreground outline-none focus:border-foreground"
        />
      </div>

      {/* ERROR */}
      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

      {/* BUTTON */}
      <button
        type="submit"
        disabled={loading}
        className="mt-2 inline-flex items-center justify-center gap-2 self-start rounded-full bg-foreground px-8 py-3.5 text-xs font-medium tracking-widest text-background transition-opacity hover:opacity-85 disabled:opacity-50"
      >
        {loading ? "SENDING..." : "SEND MESSAGE"}

        {!loading && (
          <ArrowRight
            className="size-3.5"
            aria-hidden="true"
          />
        )}
      </button>
    </form>
  )
}