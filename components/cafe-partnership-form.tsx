"use client"
import { useState } from "react"
import { ArrowRight } from "lucide-react"

export function CafePartnershipForm() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    setLoading(true)

    const formData = new FormData(e.currentTarget)

    const data = Object.fromEntries(formData)

    try {
      const response = await fetch(
        "https://pristinit.com/sipmedia/api/cafe-partner.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      )

      const result = await response.json()

      if (result.success) {
        setSubmitted(true)
      }
    } catch (error) {
      console.log(error)
    }

    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="rounded-[32px] border border-foreground/15 bg-secondary/40 p-10 text-center">
        <h2 className="font-serif text-3xl text-foreground">
          Thank You
        </h2>

        <p className="mt-4 text-muted-foreground">
          Your café partnership application has been received.
          Our team will contact you shortly.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-10"
    >
      {/* CAFE DETAILS */}
      <div>
        <h2 className="font-serif text-2xl border-b text-foreground">
          Café Details
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Input
            label="CAFÉ NAME *"
            name="cafe_name"
          />

          <Input
            label="OWNER / MANAGER NAME *"
            name="owner_name"
          />

          <Input
            label="CONTACT NUMBER *"
            name="phone"
            type="tel"
          />

          <Input
            label="EMAIL ADDRESS *"
            name="email"
            type="email"
          />

          <Input
            label="CAFÉ ADDRESS *"
            name="address"
          />

          <Input
            label="INSTAGRAM / WEBSITE"
            name="website"
          />
        </div>
      </div>

      {/* BUSINESS PROFILE */}
      <div>
        <h2 className="font-serif text-2xl border-b text-foreground">
          Business Profile
        </h2>

        <div className="mt-8">
          <Select
            label="HOW WOULD YOU DESCRIBE YOUR CAFÉ?"
            name="cafe_type"
            options={[
              "Specialty Coffee",
              "Takeaway Focused",
              "Dine-In Café",
              "Brunch Café",
              "High Foot Traffic Café",
              "Premium Lifestyle Café",
              "Other",
            ]}
          />
        </div>
      </div>

      {/* CUSTOMER TRAFFIC */}
      <div>
        <h2 className="font-serif text-2xl border-b text-foreground">
          Customer Traffic
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Select
            label="APPROXIMATE COFFEES SOLD DAILY? *"
            name="daily_coffee"
            options={[
              "50–100",
              "100–200",
              "200–400",
              "400+",
            ]}
          />

          <Select
            label="CUP SIZE USED MOST *"
            name="cup_size"
            options={[
              "8oz",
              "12oz",
              "16oz",
              "Multiple Sizes",
            ]}
          />

          <Select
            label="MONTHLY CUP USAGE *"
            name="monthly_usage"
            options={[
              "1,000–3,000",
              "3,000–6,000",
              "6,000–10,000",
              "10,000+",
            ]}
          />

          <Select
            label="OPEN TO SPONSORED BRANDING? *"
            name="sponsored"
            options={[
              "Yes",
              "No",
              "Need More Information",
            ]}
          />
        </div>
      </div>

      {/* BRANDING */}
      <div>
        <h2 className="font-serif text-2xl border-b text-foreground">
          Branding & Design
        </h2>

        <div className="mt-8 space-y-8">
          <RadioGroup
            label="DO YOU CURRENTLY USE BRANDED COFFEE CUPS? *"
            name="branded_cups"
          />

          <RadioGroup
            label="WOULD YOU LIKE YOUR LOGO FEATURED? *"
            name="logo_feature"
          />

          {/* <Select
            label="Please provide"
            name="assets"
            options={[
              "Café Logo",
              "Brand Colours",
              "Social Media Handles",
              "Existing Cup Artwork",
            ]}
          /> */}
        </div>
      </div>

      {/* FINAL QUESTION */}
      <div>
        <h2 className="font-serif text-2xl border-b text-foreground">
          Final Question
        </h2>

        <div className="mt-8">
          <label className="text-xs font-medium tracking-widest text-foreground/70">
            WHY WOULD YOUR CAFÉ BE A GOOD FIT?
          </label>

          <textarea
            name="reason"
            rows={5}
            required
            className="mt-3 w-full resize-none rounded-2xl border border-foreground/20 bg-transparent p-5 outline-none focus:border-foreground"
          />
        </div>
      </div>

      {/* NOTE */}
      <div className="rounded-2xl border border-[#D4A62A]/20 bg-[#D4A62A]/5 p-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          SipMedia partners with a limited number of cafés per suburb
          to maintain premium brand positioning and advertiser
          exclusivity.
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-xs font-medium tracking-widest text-background hover:opacity-90"
      >
        {loading ? "SUBMITTING..." : "SUBMIT APPLICATION"}

        {!loading && (
          <ArrowRight className="size-4" />
        )}
      </button>
    </form>
  )
}

function Input({
  label,
  name,
  type = "text",
}: {
  label: string
  name: string
  type?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-medium tracking-widest text-foreground/70">
        {label}
      </label>

      <input
        type={type}
        name={name}
        required
        className="border-b border-foreground/30 bg-transparent py-3 outline-none focus:border-foreground"
      />
    </div>
  )
}

function Select({
  label,
  name,
  options,
}: {
  label: string
  name: string
  options: string[]
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-medium tracking-widest text-foreground/70">
        {label}
      </label>

      <select
        name={name}
        required
        className="border-b border-foreground/30 bg-transparent py-3 outline-none focus:border-foreground"
      >
        <option value="">Select</option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  )
}

function RadioGroup({
  label,
  name,
}: {
  label: string
  name: string
}) {
  return (
    <div>
      <p className="text-xs font-medium tracking-widest text-foreground/70">
        {label}
      </p>

      <div className="mt-4 flex gap-8">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name={name}
            value="Yes"
            required
          />
          Yes
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            name={name}
            value="No"
          />
          No
        </label>
      </div>
    </div>
  )
}