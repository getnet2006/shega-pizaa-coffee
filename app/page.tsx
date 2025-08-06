import { HeroSection } from '@/components/hero-section'
import { FeaturedMenu } from '@/components/featured-menu'
import { LocationSection } from '@/components/location-section'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedMenu />
      <LocationSection />
    </main>
  )
}
