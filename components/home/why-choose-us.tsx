import { Award, Users, Heart, Star } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Celebrity Trusted",
    description: "Preferred stylist for leading Punjabi singers and actors",
  },
  {
    icon: Users,
    title: "15+ Years Experience",
    description: "Over a decade of excellence in hair and beauty services",
  },
  {
    icon: Heart,
    title: "Premium Products",
    description: "We use only the finest international brands and products",
  },
  {
    icon: Star,
    title: "10,000+ Happy Clients",
    description: "Trusted by thousands across Punjab for their transformation",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Why Choose Hair by Vishal?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Confidence starts with great hair. Experience the difference that expertise and passion make.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="text-center group">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-10 h-10 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
