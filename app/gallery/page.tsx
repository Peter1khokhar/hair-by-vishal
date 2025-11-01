"use client"

import { useState } from "react"

const categories = ["All", "Hair Styling", "Coloring", "Bridal", "Men's Grooming", "Celebrity"]

const galleryItems = [
  { category: "Hair Styling", image: "/placeholder.svg?height=600&width=600" },
  { category: "Coloring", image: "/placeholder.svg?height=600&width=600" },
  { category: "Bridal", image: "/placeholder.svg?height=600&width=600" },
  { category: "Men's Grooming", image: "/placeholder.svg?height=600&width=600" },
  { category: "Celebrity", image: "/placeholder.svg?height=600&width=600" },
  { category: "Hair Styling", image: "/placeholder.svg?height=600&width=600" },
  { category: "Coloring", image: "/placeholder.svg?height=600&width=600" },
  { category: "Bridal", image: "/placeholder.svg?height=600&width=600" },
  { category: "Men's Grooming", image: "/placeholder.svg?height=600&width=600" },
  { category: "Celebrity", image: "/placeholder.svg?height=600&width=600" },
  { category: "Hair Styling", image: "/placeholder.svg?height=600&width=600" },
  { category: "Coloring", image: "/placeholder.svg?height=600&width=600" },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredItems =
    activeCategory === "All" ? galleryItems : galleryItems.filter((item) => item.category === activeCategory)

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl  text-muted-foreground font-heading font-bold mb-6">
              Our <span className="text-primary">Gallery</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore our portfolio of stunning transformations and celebrity makeovers
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeCategory === category
                    ? "bg-primary text-secondary"
                    : "bg-card text-foreground hover:bg-primary/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <div key={index} className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.category}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-primary font-semibold">{item.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
