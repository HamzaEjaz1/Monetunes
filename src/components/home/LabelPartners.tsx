import { labelLogos } from '../../data/content'
import { optimizedImage } from '../../lib/media'

export function LabelPartners() {
  return (
    <section id="partners" className="bg-canvas pt-0 pb-16 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="mb-8 text-center text-[11px] font-medium tracking-[0.2em] text-fg-muted uppercase md:mb-10">
          Our catalog is distributed by the world&apos;s top labels
        </p>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 min-[420px]:grid-cols-3 sm:grid-cols-3 md:grid-cols-6">
          {labelLogos.map((src) => (
            <div key={src} className="flex h-20 items-center justify-center bg-canvas px-4 md:h-24">
              <img
                src={optimizedImage(src, 240, 70)}
                alt=""
                width={120}
                height={40}
                loading="lazy"
                decoding="async"
                className="max-h-8 max-w-full object-contain md:max-h-10"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
