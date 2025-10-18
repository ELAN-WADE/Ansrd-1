import { Hero } from "@/components/hero"
import { LatestPodcasts } from "@/components/latest-podcasts"
import { LatestResearch } from "@/components/latest-research"
import { LatestBlog } from "@/components/latest-blog"
import { WhatWeDo } from "@/components/what-we-do"
import { ThemesShowcase } from "@/components/themes-showcase"
import { Newsletter } from "@/components/newsletter"
import { Partners } from "@/components/partners"
import { Footer } from "@/components/footer"
import { BentoGridShowcase } from "@/components/bento-grid-showcase"
import { LearningProgressTracker } from "@/components/learning-progress-tracker"
import { ReadingProgressBar } from "@/components/reading-progress-bar"
import { VisualImpactSection } from "@/components/visual-impact-section"
import { ResearchJourneyHero } from "@/components/research-journey-hero"

export default function HomePage() {
  return (
    <div className="bg-background">
      <ReadingProgressBar />
      <Hero />

      <div className="bg-muted/30">
        <ResearchJourneyHero />
      </div>

      <div className="bg-background">
        <WhatWeDo />
      </div>

      <div className="bg-muted/20">
        <VisualImpactSection />
      </div>

      <div className="bg-background">
        <BentoGridShowcase />
      </div>

      <div className="bg-muted/30">
        <ThemesShowcase />
      </div>

      <div className="bg-background px-6 py-8">
        <LearningProgressTracker />
      </div>

      <div className="bg-muted/20">
        <LatestPodcasts />
      </div>

      <div className="bg-background">
        <LatestResearch />
      </div>

      <div className="bg-muted/30">
        <LatestBlog />
      </div>

      <div className="bg-background">
        <Newsletter />
      </div>

      <Partners />
      <Footer />
    </div>
  )
}
