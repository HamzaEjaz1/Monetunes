import { motion } from 'framer-motion'
import { Container } from '../Container'
import { Marquee } from '../Marquee'
import { riaaTracks } from '../../data/content'

function CertBadge({ type, award }: { type: 'gold' | 'platinum'; award: string }) {
  const isGold = type === 'gold'
  return (
    <div className="flex items-center gap-2">
      <span
        className={`h-2 w-2 rounded-full ${
          isGold
            ? 'bg-linear-to-br from-[#fff1c4] to-[#9c7427]'
            : 'bg-linear-to-br from-white to-[#8e949a]'
        }`}
      />
      <span className={`text-sm font-medium ${isGold ? 'text-[#e8c877]' : 'text-[#e4e7ea]'}`}>
        {award}
      </span>
    </div>
  )
}

export function RiaaCerts() {
  return (
    <section className="py-16 md:py-24">
      <Container className="mb-10">
        <h3 className="text-center text-xl font-semibold text-mt-muted-2 sm:text-2xl">
          Certified gold and platinum by RIAA
        </h3>
      </Container>

      <Marquee>
        {riaaTracks.map((track) => (
          <motion.a
            key={track.title}
            href="#"
            whileHover={{ y: -4 }}
            className="mx-3 flex w-[min(72vw,280px)] shrink-0 flex-col rounded-2xl border border-mt-line bg-white/[0.02] p-4 transition hover:border-mt-red/30"
          >
            <div className="mb-4 aspect-square overflow-hidden rounded-xl">
              <img
                src={track.art}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <p className="text-lg font-semibold text-paper">{track.title}</p>
            <p className="mt-1 text-sm text-mt-muted-3">{track.artist}</p>
            <div className="mt-4">
              <CertBadge type={track.type} award={track.award} />
            </div>
          </motion.a>
        ))}
      </Marquee>
    </section>
  )
}