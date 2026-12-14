import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { faqItems } from '../../data/content'

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-canvas py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-[11px] font-medium tracking-[0.2em] text-fg-muted uppercase">
          Questions
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
          The questions artists ask first.
        </h2>
        <div className="mt-10 flex flex-col gap-3">
          {faqItems.map((item, i) => {
            const isOpen = open === i
            return (
              <div
                key={item.question}
                className="rounded-sm border border-white/10 bg-surface px-5 md:px-6"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold md:text-lg"
                  >
                    {item.question}
                    <ChevronDown
                      className={`size-5 shrink-0 text-fg-muted transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div className={isOpen ? 'block' : 'hidden'} hidden={!isOpen}>
                  <p className="pb-5 text-sm leading-relaxed text-fg-2 md:text-base">{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
        <p className="mt-8 text-sm text-fg-2">
          More questions?{' '}
          <a href="#pricing" className="font-medium text-mt-red">
            See pricing and more answers
          </a>
        </p>
      </div>
    </section>
  )
}
