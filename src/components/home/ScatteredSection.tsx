import { Container } from '../Container'
import { SectionHeading } from '../SectionHeading'
import { WorldMap } from './WorldMap'

export function ScatteredSection() {
  return (
    <section
      aria-label="Royalties are scattered across 200+ societies."
      className="py-20 md:py-28"
    >
      <Container>
        <SectionHeading
          subtitle="Each one pays in its own currency, on its own schedule. Anything it can't match to you is left on the table."
        >
          Royalties are{' '}
          <span className="text-mt-red">scattered</span> across 200+ societies.
        </SectionHeading>
        <WorldMap />
      </Container>
    </section>
  )
}