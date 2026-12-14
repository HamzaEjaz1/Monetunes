import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Container } from '../Container'
import { SectionHeading } from '../SectionHeading'

export function RoyaltyHome() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.4, 1, 1, 0.4])

  return (
    <section ref={ref} className="overflow-hidden py-20 md:py-32">
      <Container>
        <SectionHeading subtitle="We register your songs with societies worldwide, match every payment to the right song, and pay it out in one monthly statement.">
          Every royalty, finally{' '}
          <span className="text-mt-red">home.</span>
        </SectionHeading>

        <motion.div style={{ y, opacity }} className="relative mx-auto mt-16 max-w-4xl">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-mt-line bg-linear-to-b from-white/[0.06] to-transparent p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(216,26,55,0.2),transparent_50%)]" />
            <motion.div
              className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-mt-line bg-ink shadow-[0_0_80px_rgba(216,26,55,0.25)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            >
              <div className="absolute inset-2 rounded-full border border-dashed border-mt-line/80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="/monetunes-icon.png"
                  alt=""
                  className="h-14 w-14 rounded-full"
                />
              </div>
            </motion.div>

            {['ASCAP', 'PRS', 'GEMA', 'SACEM', 'APRA'].map((label, i) => {
              const angle = (i / 5) * Math.PI * 2 - Math.PI / 2
              const x = 50 + Math.cos(angle) * 38
              const yPos = 50 + Math.sin(angle) * 38
              return (
                <motion.span
                  key={label}
                  className="absolute rounded-full border border-mt-line bg-ink/90 px-3 py-1.5 text-xs font-medium text-mt-muted-2"
                  style={{ left: `${x}%`, top: `${yPos}%`, translate: '-50% -50%' }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  {label}
                </motion.span>
              )
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}