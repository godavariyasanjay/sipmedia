"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"

type Faq = { question: string; answer: string }

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="mt-10 border-t border-foreground/15">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.question} className="border-b border-foreground/15">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="font-serif text-xl text-foreground md:text-2xl">
                {item.question}
              </span>
              <span className="shrink-0 text-foreground" aria-hidden="true">
                {isOpen ? <Minus className="size-5" /> : <Plus className="size-5" />}
              </span>
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-300 ${
                isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0">
                <p className="max-w-2xl whitespace-pre-line leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
