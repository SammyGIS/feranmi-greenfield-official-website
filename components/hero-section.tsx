"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi"
import { statsData } from "@/lib/data"
import { useFetchHeroImages } from "@/app/sanity/useFetchPage"
import { urlFor } from "@/app/sanity/utils"

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const { heroImages: sanityHeroImages, loading } = useFetchHeroImages()

  // Fallback images in case there are no Sanity images or while loading
  const fallbackImages = ["/bg1.jpg", "/bg2.jpg", "/bg3.jpg", "/bg4.jpg"]

  // Use Sanity images if available, otherwise use fallbacks
  const images =
    sanityHeroImages?.length > 0
      ? sanityHeroImages
      : fallbackImages.map((src, index) => ({ image: src, alt: `Construction project ${index + 1}` }))

  // Navigation functions
  const goToNextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % images.length)
  }, [images.length])

  const goToPrevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  // Auto-advance slideshow
  useEffect(() => {
    setIsVisible(true)

    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(slideInterval)
  }, [images.length])

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentSlide === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image.image?.asset ? urlFor(image.image).url() : image.image || "/placeholder.svg"}
              alt={image.alt || `Construction project ${index + 1}`}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
              unoptimized
            />
          </div>
        ))}
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Slideshow Navigation */}
      <div className="absolute top-1/2 z-10 flex w-full -translate-y-1/2 transform justify-between px-4">
        <button
          onClick={goToPrevSlide}
          className="rounded-full bg-black/30 p-2 text-white transition-colors duration-300 hover:bg-black/50"
          aria-label="Previous slide"
        >
          <FiChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={goToNextSlide}
          className="rounded-full bg-black/30 p-2 text-white transition-colors duration-300 hover:bg-black/50"
          aria-label="Next slide"
        >
          <FiChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-32 z-10 flex w-full justify-center">
        <div className="flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 w-3 rounded-full transition-colors duration-300 ${
                currentSlide === index ? "bg-emerald-400" : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <div className="max-w-3xl">
            <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
              Building Excellence Through <span className="text-emerald-400">Quality</span> and{" "}
              <span className="text-emerald-400">Innovation</span>
            </h1>

            <p className="mb-8 text-xl leading-relaxed text-gray-200">
              Feranmi Greenfield Resources Ltd delivers exceptional construction and engineering services with a
              commitment to excellence, integrity, and client satisfaction.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/projects"
                className="flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-8 py-4 font-semibold text-white transition-colors duration-300 hover:bg-emerald-700"
              >
                View Our Projects
                <FiArrowRight />
              </Link>

              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 rounded-md bg-white px-8 py-4 font-semibold text-emerald-800 transition-colors duration-300 hover:bg-gray-100"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black to-transparent py-5 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
            {statsData.map((stat, index) => (
              <div
                key={index}
                className={`transform text-center transition-all duration-700 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="mb-1 text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm uppercase tracking-wider text-emerald-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
