import { Award, Users, Heart, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl text-muted-foreground md:text-6xl  mb-6">
              About <span className="text-primary text-5xl font-heading font-bold">Hair by Vishal</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Where passion meets expertise, and every client becomes a masterpiece
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img src="/professional-hairstylist.png" alt="Vishal - Master Stylist" className="rounded-2xl shadow-2xl" />
            </div>
            <div>
              <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
                Meet Vishal: Master Stylist & Visionary
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  With over 15 years of experience in the beauty and grooming industry, Vishal has established himself
                  as Punjab's most trusted celebrity hairstylist. His journey began with a simple passion: to make every
                  person feel confident and beautiful.
                </p>
                <p>
                  Today, Hair by Vishal is the go-to destination for Punjabi celebrities, models, and discerning clients
                  who demand nothing but the best. From intimate bridal makeovers to high-profile celebrity
                  transformations, Vishal's artistry has graced countless special moments.
                </p>
                <p>
                  "Hair is not just about style – it's about confidence, identity, and self-expression. My mission is to
                  help every client discover their most beautiful self."
                </p>
              </div>
              <Button asChild size="lg" className="mt-8 bg-primary text-secondary hover:bg-primary/90">
                <Link href="/book">Book with Vishal</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Excellence",
                description: "We never compromise on quality and always strive for perfection",
              },
              {
                icon: Users,
                title: "Client First",
                description: "Your satisfaction and comfort are our top priorities",
              },
              {
                icon: Heart,
                title: "Passion",
                description: "We love what we do, and it shows in every service",
              },
              {
                icon: TrendingUp,
                title: "Innovation",
                description: "Staying ahead with the latest trends and techniques",
              },
            ].map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Celebrity Clients */}
      <section className="py-20 bg-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl text-primary font-heading font-bold mb-4">
              Trusted by <span className="">Punjab's Finest</span>
            </h2>
            <p className="text-lg text-primary leading-relaxed">
              Proud to be the preferred stylist for leading Punjabi singers, actors, and influencers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square rounded-lg overflow-hidden">
                <img
                  src={`/punjabi-celebrity-.jpg?height=300&width=300&query=punjabi+celebrity+${i}`}
                  alt={`Celebrity Client ${i}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
