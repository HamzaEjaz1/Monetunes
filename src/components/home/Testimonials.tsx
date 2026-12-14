import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { testimonials } from '../../data/content'
import { Container } from '../Container'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const current = testimonials[index]

  const go = (dir: -1 | 1) => {
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 md:py-28">
      <Container className="max-w-3xl text-center">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={current.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="text-xl leading-relaxed font-medium text-paper sm:text-2xl"
          >
            &ldquo;{current.quote}&rdquo;
          </motion.blockquote>
        </AnimatePresence>

        <div className="mt-10 flex flex-col items-center gap-4">
          <img
            src={current.image}
            alt=""
            className="h-14 w-14 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold">{current.name}</p>
            <p className="text-sm text-mt-muted-3">{current.role}</p>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-mt-line text-paper hover:border-mt-red/50"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-2 w-2 rounded-full transition ${
                  i === index ? 'bg-mt-red w-6' : 'bg-mt-line'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-mt-line text-paper hover:border-mt-red/50"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <a
          href="#"
          className="mt-10 inline-block text-sm font-medium text-mt-red hover:underline"
        >
          Find my royalties
        </a>
      </Container>
    </section>
  )
}