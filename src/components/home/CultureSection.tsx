import { motion } from 'framer-motion'
import { Container } from '../Container'

export function CultureSection() {
  return (
    <section className="bg-canvas py-20 md:py-28">
      <Container className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-5 text-[11px] font-medium tracking-[0.2em] text-fg-muted uppercase">
            Top 1% of publishers
          </p>
          <h2 className="text-3xl leading-[1.1] font-bold tracking-tight text-balance md:text-4xl lg:text-5xl">
            Built for the speed of culture
          </h2>
          <p className="mt-6 text-base leading-relaxed text-mt-muted-2">
            Traditional royalty infrastructure is made for CDs and vinyl, not TikTok
            and streaming. It&apos;s slow, unclear, and outdated.
          </p>
          <p className="mt-4 text-base leading-relaxed text-mt-muted-3">
            Monetunes was created for today&apos;s music world, where a track can go viral
            overnight. By blending sharp music expertise with technology, we track,
            collect, and help scale catalogs that grow at the speed of culture.
          </p>
          <a
            href="#find"
            className="mt-8 inline-flex h-11 items-center rounded-sm bg-mt-red px-5 text-sm font-semibold hover:bg-mt-red-hover"
          >
            Try now for free
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-md"
        >
          <img
            src="https://www.monetunes.com/assets/monetunes_musoai-DyUVP_k_.avif"
            alt="Monetunes publishing platform interface"
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-cover"
          />
        </motion.div>
      </Container>
    </section>
  )
}