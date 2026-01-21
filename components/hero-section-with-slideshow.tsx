"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { FiArrowRight } from "react-icons/fi"
import { statsData } from "@/lib/data"
import HeroSlideshow from "./hero-slideshow"

export default function HeroSectionWithSlideshow() {
  const [isVisible, setIsVisible] = useState(false)

  // Hero background images
  const heroImages = [
    "/placeholder.svg?height=1080&width=1920",
    "/placeholder.svg?height=1080&width=1920",
    "/placeholder.svg?height=1080&width=1920",
    "/placeholder.svg?height=1080&width=1920",
  ]

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slideshow */}
      <HeroSlideshow images={heroImages} interval={5000} showControls={true} showIndicators={true} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Building Excellence Through <span className="text-emerald-400">Quality</span> and{" "}
              <span className="text-emerald-400">Innovation</span>
            </h1>

            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Feranmi Greenfield Resources Ltd delivers exceptional construction and engineering services with a
              commitment to excellence, integrity, and client satisfaction.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/projects"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-md font-semibold transition-colors duration-300 flex items-center justify-center gap-2"
              >
                View Our Projects
                <FiArrowRight />
              </Link>

              <Link
                href="/contact"
                className="bg-white hover:bg-gray-100 text-emerald-800 px-8 py-4 rounded-md font-semibold transition-colors duration-300 flex items-center justify-center gap-2"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent py-12 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {statsData.map((stat, index) => (
              <div
                key={index}
                className={`text-center transform transition-all duration-700 delay-${index * 100} ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-emerald-400 text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
