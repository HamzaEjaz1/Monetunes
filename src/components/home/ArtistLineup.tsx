import { lineupRows, riaaTracks } from '../../data/content'
import { Marquee } from '../Marquee'

function NameRow({
  names,
  reverse,
}: {
  names: readonly string[]
  reverse?: boolean
}) {
  return (
    <Marquee direction={reverse ? 'right' : 'left'}>
      {names.map((name) => (
        <span
          key={name}
          className="mx-5 shrink-0 text-[length:var(--mt-name,clamp(34px,3.35vw,48px))] font-semibold tracking-tight whitespace-nowrap"
        >
          {name}
        </span>
      ))}
    </Marquee>
  )
}

export function ArtistLineup() {
  return (
    <section className="mt-lineup" aria-label="100K+ songs from the biggest names in music.">
      <div className="mt-wrap mt-lineup__head">
        <h2 className="mt-lineup__title">
          100K+ songs from the <span className="mt-accent">biggest</span> names in music.
        </h2>
        <div className="mt-cta">
          <a href="#find" className="mt-btn">
            Find my missing royalties
          </a>
          <span className="mt-cta__note">Free estimate from your Spotify link</span>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <NameRow names={lineupRows[0]} />
        <NameRow names={lineupRows[1]} reverse />
        <NameRow names={lineupRows[2]} />
      </div>

      <div className="mt-wrap">
        <h3 className="mt-certs__title">Certified gold and platinum by RIAA</h3>
        <ul className="mt-certs__list">
          {riaaTracks.map((track) => (
            <li
              key={track.title}
              className={`mt-cert ${track.type === 'gold' ? 'mt-cert--gold' : 'mt-cert--platinum'}`}
            >
              <a href={track.art} target="_blank" rel="noreferrer">
                <span className="mt-cert__art">
                  <span className="mt-cert__record" />
                  <span className="mt-cert__sleeve">
                    <img
                      src={track.art}
                      alt={`${track.title} by ${track.artist}, ${track.award}`}
                      width={160}
                      height={160}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                </span>
                <span className="mt-cert__title">{track.title}</span>
                <span className="mt-cert__artist">{track.artist}</span>
                <span className="mt-cert__level">
                  <span className="mt-cert__dot" />
                  {track.award}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
