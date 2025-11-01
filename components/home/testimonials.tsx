"use client"

import { Star } from "lucide-react"
import { useState } from "react"

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Bride",
    image: "/indian-woman-portrait.png",
    rating: 5,
    text: "Vishal made my wedding day absolutely perfect! His attention to detail and understanding of what I wanted was incredible. I felt like a princess!",
  },
  {
    name: "Rajveer Singh",
    role: "Punjabi Singer",
    image: "/punjabi-man-portrait.jpg",
    rating: 5,
    text: "I trust only Vishal with my hair before every performance. His expertise and creativity are unmatched. Highly recommended!",
  },
  {
    name: "Simran Kaur",
    role: "Fashion Model",
    image: "/indian-model-portrait.jpg",
    rating: 5,
    text: "The best salon experience in Punjab! Professional, luxurious, and the results are always stunning. Vishal is a true artist.",
  },
  {
    name: "Arjun Mehta",
    role: "Business Professional",
    image: "/indian-businessman-portrait.png",
    rating: 5,
    text: "Excellent grooming services! The ambiance is premium and the staff is highly skilled. I always leave feeling confident and refreshed.",
  },
]

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Don't just take our word for it – hear from our satisfied clients
          </p>
        </div>

        {/* Testimonials */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex flex-col items-center text-center">
              {/* Image */}
              <img
                src={testimonials[activeIndex].image || "/placeholder.svg"}
                alt={testimonials[activeIndex].name}
                className="w-20 h-20 rounded-full object-cover mb-6"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Text */}
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6 italic">
                "{testimonials[activeIndex].text}"
              </p>

              {/* Name */}
              <div>
                <div className="font-heading font-bold text-xl text-foreground">{testimonials[activeIndex].name}</div>
                <div className="text-muted-foreground">{testimonials[activeIndex].role}</div>
              </div>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeIndex ? "bg-primary w-8" : "bg-muted hover:bg-muted-foreground"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
