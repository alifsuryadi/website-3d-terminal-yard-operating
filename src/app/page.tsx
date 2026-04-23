import { HeroSection } from '@/components/sections/HeroSection'
import { AINetworkSection } from '@/components/sections/AINetworkSection'
import { VisualizationSection } from '@/components/sections/VisualizationSection'
import { OperationsSection } from '@/components/sections/OperationsSection'
import { YOSSection } from '@/components/sections/YOSSection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AINetworkSection />
      <VisualizationSection />
      <OperationsSection />
      <YOSSection />
    </main>
  )
}
