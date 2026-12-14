import { Footer } from '../components/Footer'
import { FloatingWidgets } from '../components/FloatingWidgets'
import { Header } from '../components/Header'
import { ArtistLineup } from '../components/home/ArtistLineup'
import { BlackBox } from '../components/home/BlackBox'
import { CommunityArtists } from '../components/home/CommunityArtists'
import { CultureSection } from '../components/home/CultureSection'
import { DealSection } from '../components/home/DealSection'
import { FAQ } from '../components/home/FAQ'
import { Hero } from '../components/home/Hero'
import { HowItWorks } from '../components/home/HowItWorks'
import { LabelPartners } from '../components/home/LabelPartners'
import { StorySection } from '../components/home/StorySection'

export function HomePage() {
  return (
    <div className="bg-canvas text-paper">
      <Header />
      <main>
        <Hero />
        <ArtistLineup />
        <StorySection />
        <BlackBox />
        <DealSection />
        <CommunityArtists />
        <LabelPartners />
        <HowItWorks />
        <CultureSection />
        <FAQ />
      </main>
      <Footer />
      <FloatingWidgets />
    </div>
  )
}
