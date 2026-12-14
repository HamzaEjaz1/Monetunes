import { useState } from 'react'
import { lineupRows, riaaTracks } from '../../data/content'
import { Marquee } from '../Marquee'

function NameButton({
  name,
  active,
  pinned,
  onHover,
  onPick,
}: {
  name: string
  active: boolean
  pinned: boolean
  onHover: (name: string) => void
  onPick: (name: string) => void
}) {
  return (
    <button
      type="button"
      aria-pressed={pinned}
      onMouseEnter={() => onHover(name)}
      onFocus={() => onHover(name)}
      onClick={() => onPick(name)}
      className="group mx-5 shrink-0 border-0 bg-transparent p-0 text-[length:var(--mt-name)] leading-none font-semibold tracking-tight whitespace-nowrap text-paper"
    >
      <span className="relative inline-block pb-1">
        {name}
        <span
          className={`absolute right-0 bottom-0 left-0 h-0.5 origin-left bg-mt-red transition-transform duration-200 ${
            active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}
        />
      </span>
    </button>
  )
}

function NameRow({
  names,
  reverse,
  active,
  pinned,
  onHover,
  onPick,
}: {
  names: readonly string[]
  reverse?: boolean
  active: string
  pinned: string
  onHover: (name: string) => void
  onPick: (name: string) => void
}) {
  return (
    <Marquee direction={reverse ? 'right' : 'left'}>
      {names.map((name) => (
        <NameButton
          key={name}
          name={name}
          active={active === name}
          pinned={pinned === name}
          onHover={onHover}
          onPick={onPick}
        />
      ))}
    </Marquee>
  )
}

export function ArtistLineup() {
  const [active, setActive] = useState<string>(lineupRows[0][0])
  const [pinned, setPinned] = useState<string>('')

  function pick(name: string) {
    setActive(name)
    setPinned((current) => (current === name ? '' : name))
  }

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

      <div className={`flex flex-col gap-5 ${pinned ? 'mt-lineup-held' : ''}`}>
        <p className="mt-certs__title mx-auto w-full max-w-[1440px] px-[var(--mt-gutter)]">
          {pinned
            ? 'Click the underlined name again to let the row move.'
            : 'Rest on a name to pause its row. Click to hold it.'}
        </p>
        <NameRow
          names={lineupRows[0]}
          active={active}
          pinned={pinned}
          onHover={(name) => {
            if (!pinned) setActive(name)
          }}
          onPick={pick}
        />
        <NameRow
          names={lineupRows[1]}
          reverse
          active={active}
          pinned={pinned}
          onHover={(name) => {
            if (!pinned) setActive(name)
          }}
          onPick={pick}
        />
        <NameRow
          names={lineupRows[2]}
          active={active}
          pinned={pinned}
          onHover={(name) => {
            if (!pinned) setActive(name)
          }}
          onPick={pick}
        />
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
