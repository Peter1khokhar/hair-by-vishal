import { Button } from "@/components/ui/button"
import Link from "next/link"

const galleryImages = [
  "/celebrity-hairstyle-transformation.jpg",
  "/bridal-makeup-punjabi.jpg",
  "/mens-haircut-modern-style.jpg",
  "/hair-coloring-balayage.jpg",
  "/salon-interior-luxury.jpg",
  "/professional-makeup-artist.jpg",
]

export function GalleryPreview() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-black mb-4">Our Work Speaks for Itself</h2>
          <p className="text-lg text-black/70 leading-relaxed">
            Browse through our portfolio of stunning transformations and celebrity makeovers
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {galleryImages.map((image, index) => (
            <div key={index} className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer">
              <img
                src={image || "/placeholder.svg"}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button asChild size="lg" className="bg-primary text-secondary hover:bg-primary/90">
            <Link href="/gallery">View Full Gallery</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
