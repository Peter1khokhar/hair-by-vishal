import { Star } from "lucide-react"

const reviews = [
  {
    name: "Priya Sharma",
    role: "Bride",
    image: "/indian-woman-portrait.png",
    rating: 5,
    date: "March 2025",
    text: "Vishal made my wedding day absolutely perfect! His attention to detail and understanding of what I wanted was incredible. I felt like a princess! The entire team was professional and made me feel so comfortable.",
  },
  {
    name: "Rajveer Singh",
    role: "Punjabi Singer",
    image: "/punjabi-man-portrait.jpg",
    rating: 5,
    date: "February 2025",
    text: "I trust only Vishal with my hair before every performance. His expertise and creativity are unmatched. He understands the stage requirements and always delivers beyond expectations. Highly recommended!",
  },
  {
    name: "Simran Kaur",
    role: "Fashion Model",
    image: "/indian-model-portrait.jpg",
    rating: 5,
    date: "January 2025",
    text: "The best salon experience in Punjab! Professional, luxurious, and the results are always stunning. Vishal is a true artist who knows exactly how to bring out your best features.",
  },
  {
    name: "Arjun Mehta",
    role: "Business Professional",
    image: "/indian-businessman-portrait.png",
    rating: 5,
    date: "January 2025",
    text: "Excellent grooming services! The ambiance is premium and the staff is highly skilled. I always leave feeling confident and refreshed. Worth every penny!",
  },
  {
    name: "Neha Verma",
    role: "Bride",
    image: "/placeholder.svg?height=100&width=100",
    rating: 5,
    date: "December 2024",
    text: "My bridal makeup and hair were flawless! Vishal listened to all my concerns and created a look that was perfect for me. All my guests were asking about my makeup artist!",
  },
  {
    name: "Karan Gill",
    role: "Actor",
    image: "/placeholder.svg?height=100&width=100",
    rating: 5,
    date: "December 2024",
    text: "Been coming here for years and never disappointed. Vishal keeps up with all the latest trends and techniques. The quality of service is consistently excellent.",
  },
]

export default function ReviewsPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl text-muted-foreground font-heading font-bold mb-6">
              Client <span className="text-primary">Reviews</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Hear what our satisfied clients have to say about their experience
            </p>

            {/* Rating Summary */}
            <div className="mt-12 flex flex-col items-center">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 fill-primary text-primary" />
                ))}
              </div>
              <div className="text-4xl font-heading font-bold text-primary mb-2">5.0</div>
              <div className="text-muted-foreground">Based on 500+ reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {reviews.map((review, index) => (
              <div key={index} className="bg-card rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <img
                    src={review.image || "/placeholder.svg"}
                    alt={review.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-heading font-bold text-xl text-foreground">{review.name}</h3>
                    <p className="text-muted-foreground text-sm">{review.role}</p>
                    <p className="text-muted-foreground text-xs mt-1">{review.date}</p>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-muted-foreground leading-relaxed">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">Ready to Join Our Happy Clients?</h2>
            <p className="text-lg text-muted-foreground mb-8">Experience the Hair by Vishal difference for yourself</p>
          </div>
        </div>
      </section>
    </main>
  )
}
