import { Search } from 'lucide-react'
import { societyLogos } from '../../data/content'
import { optimizedImage } from '../../lib/media'
import { HeroNetwork } from '../three/HeroNetwork'

export function Hero() {
  return (
    <section className="relative bg-canvas">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(125%_125%_at_50%_10%,#0a0a0a_40%,transparent_100%)]" />
      <div className="relative z-10 flex min-h-[calc(100dvh-80px)] flex-col md:min-h-[calc(100dvh-96px)]">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6">
          <div className="flex flex-1 flex-col justify-center pt-20 pb-10 md:pt-32 lg:pt-36">
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-10 xl:gap-16">
              <div>
                <h1 className="max-w-2xl text-[clamp(2.35rem,8vw,3rem)] leading-[0.98] font-extrabold tracking-tight text-balance text-paper sm:text-5xl md:text-6xl lg:text-7xl">
                  Find royalties you&apos;re <span className="text-mt-red">owed</span>.
                </h1>
                <p
                  id="direct-answer"
                  className="mt-6 max-w-[48ch] text-base leading-relaxed text-fg-2 md:mt-7 md:text-lg"
                >
                  Monetunes scans 200+ collection societies to find black box royalties
                  that belong to you. Keep 100% ownership.
                </p>
                <form
                  id="find"
                  className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row md:flex-col lg:flex-row"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div className="relative flex-1">
                    <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-fg-2" />
                    <input
                      type="text"
                      placeholder="Artist name or Spotify link"
                      aria-label="Artist name or Spotify link"
                      className="h-12 w-full rounded-sm border border-white/15 bg-surface pr-4 pl-11 text-paper placeholder:text-fg-2 focus:border-mt-red focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center rounded-sm bg-mt-red px-7 text-sm font-semibold whitespace-nowrap text-white hover:bg-mt-red-hover sm:w-auto md:w-full lg:w-auto"
                  >
                    Find my royalties
                  </button>
                </form>
                <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-fg-2">
                  Label, publisher or manager?
                  <button
                    type="button"
                    className="inline-flex h-9 items-center rounded-sm border border-white/20 px-3 text-sm font-medium text-paper hover:bg-white/5"
                  >
                    Book a demo
                  </button>
                </p>
              </div>

              <div className="self-center">
                <HeroNetwork />
              </div>
            </div>
          </div>

          <div className="shrink-0 overflow-hidden border-t border-white/[0.08] pt-7 pb-10 md:pb-16">
            <p className="mb-4 text-[11px] font-medium tracking-[0.2em] text-fg-2 uppercase">
              We reconcile across 200+ societies
            </p>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-canvas to-transparent md:w-32" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-canvas to-transparent md:w-32" />
              <div className="animate-marquee-long flex w-max items-center will-change-transform hover:[animation-play-state:paused]">
                {Array.from({ length: 4 }, (_, copy) => (
                  <div key={copy} className="flex items-center" aria-hidden={copy > 0}>
                    {societyLogos.map((logo) => (
                      <div
                        key={`${copy}-${logo.alt}`}
                        className="flex h-14 w-[148px] shrink-0 items-center justify-center md:h-20 md:w-[178px]"
                      >
                        <img
                          src={optimizedImage(logo.src, 320, 60)}
                          alt={copy === 0 ? logo.alt : ''}
                          width={148}
                          height={40}
                          decoding="async"
                          loading={copy === 0 ? 'eager' : 'lazy'}
                          className="max-h-full max-w-full object-contain opacity-70 brightness-0 invert transition-opacity hover:opacity-100"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
