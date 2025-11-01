import { Hero } from "@/components/home/hero"
import { FeaturedServices } from "@/components/home/featured-services"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { GalleryPreview } from "@/components/home/gallery-preview"
import { Testimonials } from "@/components/home/testimonials"
import { CTA } from "@/components/home/cta"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedServices />
      <WhyChooseUs />
      <GalleryPreview />
      <Testimonials />
      <CTA />
    </main>
  )
}
