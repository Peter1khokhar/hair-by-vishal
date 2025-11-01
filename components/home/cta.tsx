import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Phone, Calendar } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-6">
            Ready for Your Transformation?
          </h2>
          <p className="text-lg md:text-xl text-secondary/80 mb-8 leading-relaxed">
            Book your appointment today and experience the Hair by Vishal difference. Your journey to stunning style
            starts here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="bg-secondary text-primary hover:bg-secondary/90 text-lg px-8 py-6">
              <Link href="/book">
                <Calendar className="mr-2 w-5 h-5" />
                Book Appointment
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-primary text-lg px-8 py-6 bg-transparent"
            >
              <a href="tel:+917973813658">
                <Phone className="mr-2 w-5 h-5" />
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
