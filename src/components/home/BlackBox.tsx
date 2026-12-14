import { ChevronLeft, ChevronRight } from 'lucide-react'
import { optimizedImage } from '../../lib/media'
import { useState } from 'react'

const trusted = [
  {
    name: 'BEAUZ',
    image:
      'https://images.ctfassets.net/g85915qzar4g/7qiuFUOm8CDH0conBcpM84/028c2370d53204244cae9c3f0049cbb6/658087625_1518157376339356_1131867918896561148_n.jpg',
  },
  {
    name: 'Ki Alexis',
    image:
      'https://images.ctfassets.net/g85915qzar4g/6dBviIPbdsXTzIYxFXl73F/309d82f4c88c1ed5becc8aaa6f163508/images__1_.jpeg',
  },
  {
    name: 'ippo.tsk',
    image:
      'https://images.ctfassets.net/g85915qzar4g/4QkHr8vhUyh7RoKO20HqeI/40fde4eb50d985df7b21e10dd7298c85/a1970050201_1x1_700.avif',
  },
  {
    name: 'This New Light',
    image:
      'https://images.ctfassets.net/g85915qzar4g/6gJzmm4kqmdg9KEcID16fs/bca90f84e0bd68a6252528c6c6911404/ab6761610000e5ebfbac6d056bf8ad1d4304962a.jpeg',
  },
  {
    name: 'Roberta Flack',
    image:
      'https://images.ctfassets.net/g85915qzar4g/6Ml6TKpW3vK2NH0MEUH2Cx/8b471c0b29a2fb07774c1d0cb29651d4/singer-roberta-Flack-1970-b578454890524b01bcbf41b0f6762234.jpg',
  },
]

export function BlackBox() {
  const [index, setIndex] = useState(0)
  const artist = trusted[index]

  return (
    <section className="bg-canvas py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-md border border-white/10 bg-white/[0.02]">
          <div className="grid lg:grid-cols-12">
            <div className="border-b border-white/10 p-5 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0 lg:p-14">
              <p className="mb-6 text-[10px] font-bold tracking-[0.25em] text-fg-2 uppercase">
                The Black Box
              </p>
              <h2 className="max-w-[22ch] text-3xl leading-[1.1] font-bold tracking-tight md:text-4xl lg:text-5xl">
                Billions in <span className="text-mt-red">royalties</span> never reach the
                artists who earned them.
              </h2>
              <div className="mt-8 max-w-xl space-y-5">
                <p className="text-base leading-relaxed whitespace-pre-line md:text-lg">
                  Every year, billions in royalties go unclaimed, stuck in a black box
                  because no one knows who to pay. Even registered with a PRO, most artists
                  are missing money without a publishing deal.
                </p>
                <p className="text-base leading-relaxed text-fg-2">
                  Monetunes recovers what&apos;s yours across 200+ collection societies:
                  performance, mechanical, and the royalties that labels and distributors
                  typically don&apos;t collect. We never touch the income you already receive.
                </p>
                <p className="text-base leading-relaxed whitespace-pre-line text-fg-2">
                  {`You keep 100% ownership of your songs.\nDistribution is 10%. Publishing is 15%, or 13.5% when bundled with distribution. Sync is a 25% commission on upfront fees.`}
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#find"
                  className="inline-flex h-11 items-center rounded-sm bg-mt-red px-5 text-sm font-semibold hover:bg-mt-red-hover"
                >
                  Claim your royalties
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex h-11 items-center rounded-sm border border-white/15 px-5 text-sm font-medium hover:bg-white/5"
                >
                  How it works
                </a>
              </div>
            </div>

            <div className="relative min-h-[420px] bg-white/[0.025] lg:col-span-5">
              <img
                key={artist.name}
                src={optimizedImage(artist.image, 900, 72)}
                alt={`${artist.name} portrait`}
                width={900}
                height={1100}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-canvas/90 via-canvas/35 to-transparent" />
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => setIndex((i) => (i - 1 + trusted.length) % trusted.length)}
                className="absolute top-1/2 left-4 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-canvas/70 p-2.5 text-white backdrop-blur hover:text-mt-red"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setIndex((i) => (i + 1) % trusted.length)}
                className="absolute top-1/2 right-4 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-canvas/70 p-2.5 text-white backdrop-blur hover:text-mt-red"
              >
                <ChevronRight className="size-5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 z-10 flex justify-end pr-6 pb-6">
                <div className="flex gap-1.5">
                  {trusted.map((person, dot) => (
                    <button
                      key={person.name}
                      type="button"
                      aria-label={`Show testimonial ${dot + 1}`}
                      onClick={() => setIndex(dot)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        dot === index ? 'w-6 bg-mt-red' : 'w-2 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-6 md:p-8 lg:p-10">
                <p className="text-[10px] font-bold tracking-[0.25em] text-white/70 uppercase">
                  Trusted by
                </p>
                <p className="text-lg font-semibold">{artist.name}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
