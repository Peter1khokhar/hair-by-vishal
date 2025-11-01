"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-secondary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/luxury-salon-interior-modern-elegant.jpg"
          alt="Luxury Salon Interior"
          className="w-full h-full object-cover opacity-100"
        />
        <div className="absolute inset-0 bg-linear-to-b from-secondary/10 via-secondary/20 to-secondary" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Trusted by Punjabi Celebrities</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl text-muted-foreground md:text-7xl lg:text-5xl font-heading font-bold text-gray leading-tight">
            Transform Your Look.
            <br />
            <span className="text-primary">Redefine Your Style.</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray/80 max-w-2xl mx-auto leading-relaxed">
            Unisex Salon by Vishal – Where artistry meets excellence. Experience premium hair styling, coloring, makeup,
            and grooming services in the heart of Punjab.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button asChild size="lg" className="bg-primary text-secondary hover:bg-primary/90 text-lg px-8 py-6 group">
              <Link href="/book">
                Book Your Appointment
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-secondary text-lg px-8 py-6 bg-transparent"
            >
              <Link href="/services">View Services</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary">15+</div>
              <div className="text-sm text-gray/70 mt-1">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary">50+</div>
              <div className="text-sm text-gray/70 mt-1">Celebrity Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary">10K+</div>
              <div className="text-sm text-gray/70 mt-1">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  )
}
