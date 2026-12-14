import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function SectionHeading({
  eyebrow,
  children,
  subtitle,
  align = 'center',
}: {
  eyebrow?: string
  children: ReactNode
  subtitle?: string
  align?: 'center' | 'left'
}) {
  const alignClass =
    align === 'center' ? 'text-center mx-auto' : 'text-left mr-auto'

  return (
    <motion.div
      className={`max-w-3xl ${alignClass}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {eyebrow ? (
        <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-mt-muted-4 uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-paper sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
        {children}
      </h2>
      {subtitle ? (
        <p className="mt-5 text-base leading-relaxed text-mt-muted-2 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  )
}