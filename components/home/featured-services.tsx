import { Scissors, Palette, Sparkles, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  {
    icon: Scissors,
    title: "Hair Styling & Cuts",
    description:
      "Expert cuts and styling for all hair types. From classic to contemporary, we create looks that turn heads.",
    image: "/professional-haircut-salon.png",
  },
  {
    icon: Palette,
    title: "Hair Coloring",
    description: "Premium coloring services including highlights, balayage, and complete color transformations.",
    image: "/hair-coloring-salon.png",
  },
  {
    icon: Sparkles,
    title: "Bridal Makeup",
    description: "Stunning bridal looks that make your special day unforgettable. Trusted by brides across Punjab.",
    image: "/bridal-makeup-elegant.jpg",
  },
  {
    icon: User,
    title: "Men's Grooming",
    description:
      "Complete grooming services including beard styling, facials, and premium haircuts for the modern man.",
    image: "/mens-grooming-barbershop.jpg",
  },
]

export function FeaturedServices() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">Our Signature Services</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Experience world-class beauty and grooming services tailored to your unique style
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg bg-card shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-secondary/90 to-transparent" />

                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-secondary" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                  <Button asChild variant="link" className="text-primary hover:text-primary/80 p-0">
                    <Link href="/services">Learn More →</Link>
                  </Button>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button asChild size="lg" className="bg-primary text-secondary hover:bg-primary/90">
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
