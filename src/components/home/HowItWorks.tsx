import { Music, TrendingUp, UserPlus } from 'lucide-react'
import { steps } from '../../data/content'

const icons = [UserPlus, Music, TrendingUp]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full bg-canvas py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-md border border-white/10 bg-white/[0.02]">
          <div className="border-b border-white/10 bg-canvas px-6 py-10 text-center md:py-12">
            <p className="mb-5 text-[11px] font-medium tracking-[0.2em] text-fg-muted uppercase">
              How it works
            </p>
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
              Three steps. No <span className="text-mt-red">guesswork</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-fg-2 md:text-lg">
              From sign-up to your first deposit.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-px bg-white/10 md:grid-cols-3">
            {steps.map((step, i) => {
              const Icon = icons[i]
              return (
                <div
                  key={step.title}
                  className="group relative overflow-hidden bg-surface p-6 transition-colors duration-300 hover:bg-white/[0.04] md:p-8"
                >
                  <span
                    className="absolute top-2 right-4 leading-none font-bold text-white/[0.03] select-none md:top-4 md:right-6"
                    style={{ fontSize: 'clamp(5rem, 10vw, 9rem)' }}
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="relative z-10 flex h-full flex-col items-start">
                    <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-fg-2">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-fg-2">{step.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
