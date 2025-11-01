import { Scissors, Palette, Sparkles, User, Droplet, Wind } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  {
    icon: Scissors,
    category: "Hair Styling & Cuts",
    image: "/professional-haircut-salon.png",
    services: [
      { name: "Women's Haircut", price: "₹800 - ₹1,500" },
      { name: "Men's Haircut", price: "₹100 - ₹150" },
      { name: "Kids Haircut", price: "₹50" },
      { name: "Hair Styling", price: "₹50 - ₹100" },
    ],
  },
  {
    icon: Palette,
    category: "Hair Coloring",
    image: "/hair-coloring-balayage.jpg",
    services: [
      { name: "Full Color", price: "₹1,000 - ₹3,000" },
      { name: "Highlights", price: "₹2,500 - ₹5,000" },
      { name: "Balayage", price: "₹4,000 - ₹8,000" },
      { name: "Root Touch-up", price: "₹1,500 - ₹2,500" },
    ],
  },
  {
    icon: Sparkles,
    category: "Bridal Services",
    image: "/bridal-makeup-indian.jpg",
    services: [
      { name: "Bridal Makeup", price: "₹5,000 - ₹7,000" },
      { name: "Bridal Hair", price: "₹4,000 - ₹8,000" },
      { name: "Pre-Bridal Package", price: "₹20,000" },
      { name: "Engagement Makeup", price: "₹8,000 - ₹15,000" },
    ],
  },
  {
    icon: User,
    category: "Men's Grooming",
    image: "/mens-grooming-barbershop.jpg",
    services: [
      { name: "Beard Styling", price: "₹100 - ₹250" },
      { name: "Men's Facial", price: "₹200 - ₹400" },
      { name: "Hair & Beard Combo", price: "₹200 - ₹500" },
      { name: "Grooming Package", price: "₹2,500" },
    ],
  },
  {
    icon: Droplet,
    category: "Hair Treatments",
    image: "/hair-spa-treatment.jpg",
    services: [
      { name: "Keratin Treatment", price: "₹5,000 - ₹10,000" },
      { name: "Hair Spa", price: "₹1,500 - ₹3,000" },
      { name: "Smoothening", price: "₹4,000 - ₹8,000" },
      { name: "Deep Conditioning", price: "₹1,000 - ₹2,000" },
    ],
  },
  {
    icon: Wind,
    category: "Special Occasions",
    image: "/party-makeup-hairstyle.jpg",
    services: [
      { name: "Party Makeup", price: "₹3,000 - ₹6,000" },
      { name: "Party Hair", price: "₹2,000 - ₹4,000" },
      { name: "Photoshoot Styling", price: "₹5,000+" },
      { name: "Celebrity Styling", price: "Custom Quote" },
    ],
  },
]

export default function ServicesPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl text-muted-foreground font-heading font-bold mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Comprehensive beauty and grooming solutions tailored to your unique style
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Image */}
                  <div className={index % 2 === 1 ? "md:order-2" : ""}>
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src={service.image || "/placeholder.svg"}
                        alt={service.category}
                        className="w-full h-[400px] object-cover"
                      />
                      <div className="absolute top-6 left-6 w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center">
                        <Icon className="w-8 h-8 text-secondary" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={index % 2 === 1 ? "md:order-1" : ""}>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                      {service.category}
                    </h2>
                    <div className="space-y-4">
                      {service.services.map((item, i) => (
                        <div key={i} className="flex justify-between items-center py-3 border-b border-border">
                          <span className="text-lg text-foreground">{item.name}</span>
                          <span className="text-lg font-semibold text-primary">{item.price}</span>
                        </div>
                      ))}
                    </div>
                    <Button asChild size="lg" className="mt-6 bg-primary text-secondary hover:bg-primary/90">
                      <Link href="/book">Book This Service</Link>
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-secondary mb-6">Not Sure Which Service You Need?</h2>
            <p className="text-lg text-secondary/80 mb-8">
              Book a free consultation with Vishal and get personalized recommendations
            </p>
            <Button asChild size="lg" className="bg-secondary text-primary hover:bg-secondary/90">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
