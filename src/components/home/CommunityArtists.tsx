import { communityArtists } from '../../data/content'
import { optimizedImage } from '../../lib/media'
import { Marquee } from '../Marquee'

function ArtistChip({
  name,
  genre,
  image,
}: {
  name: string
  genre: string
  image: string
}) {
  return (
    <div className="mx-2 flex shrink-0 items-center gap-4 rounded-xl border border-white/10 bg-surface px-5 py-3.5">
      <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-mt-red/15 text-base font-semibold text-mt-red">
        <img
          src={optimizedImage(image, 112, 60)}
          alt=""
          width={56}
          height={56}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div>
        <p className="text-base font-medium whitespace-nowrap">{name}</p>
        <p className="text-sm text-fg-2">{genre}</p>
      </div>
    </div>
  )
}

export function CommunityArtists() {
  const forward = communityArtists
  const reverse = [...communityArtists].reverse()

  return (
    <section id="community" className="overflow-hidden bg-canvas pt-20 pb-10 md:pt-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <p className="mb-5 text-[11px] font-medium tracking-[0.2em] text-fg-muted uppercase">
          Our community
        </p>
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          Powered by great <span className="text-mt-red">artists</span>.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base text-fg-2 md:text-lg">
          Join thousands of talented artists already collecting their royalties worldwide.
        </p>
      </div>

      <div className="relative mt-12">
        <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-12 bg-gradient-to-r from-canvas to-transparent" />
        <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-12 bg-gradient-to-l from-canvas to-transparent" />
        <Marquee direction="left">
          {forward.map((artist) => (
            <ArtistChip key={artist.name} {...artist} />
          ))}
        </Marquee>
        <Marquee direction="right" className="mt-4">
          {reverse.map((artist) => (
            <ArtistChip key={`${artist.name}-b`} {...artist} />
          ))}
        </Marquee>
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href="#how-it-works"
          className="inline-flex h-11 items-center justify-center rounded-sm border border-white/20 px-5 text-sm font-semibold hover:bg-white/5"
        >
          Read case studies
        </a>
      </div>
    </section>
  )
}
