"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"

interface HeroSlideshowProps {
  images: string[]
  interval?: number
  showControls?: boolean
  showIndicators?: boolean
}

export default function HeroSlideshow({
  images,
  interval = 5000,
  showControls = true,
  showIndicators = true,
}: HeroSlideshowProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Auto-advance slideshow
  useEffect(() => {
    if (interval <= 0) return // Don't auto-advance if interval is 0 or negative

    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length)
    }, interval)

    return () => clearInterval(slideInterval)
  }, [images.length, interval])

  // Navigation functions
  const goToNextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % images.length)
  }, [images.length])

  const goToPrevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  return (
    <div className="absolute inset-0 z-0">
      {/* Images */}
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentSlide === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={currentSlide !== index}
        >
          <Image
            src={image || "/placeholder.svg"}
            alt={`Slide ${index + 1}`}
            fill
            className="object-cover"
            priority={index === 0}
            sizes="100vw"
          />
        </div>
      ))}

      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Navigation Controls */}
      {showControls && images.length > 1 && (
        <div className="absolute z-10 flex justify-between w-full px-4 top-1/2 transform -translate-y-1/2">
          <button
            onClick={goToPrevSlide}
            className="bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors duration-300"
            aria-label="Previous slide"
          >
            <FiChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goToNextSlide}
            className="bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors duration-300"
            aria-label="Next slide"
          >
            <FiChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Slide Indicators */}
      {showIndicators && images.length > 1 && (
        <div className="absolute bottom-8 z-10 flex justify-center w-full">
          <div className="flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  currentSlide === index ? "bg-emerald-400" : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentSlide === index}
              ></button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
