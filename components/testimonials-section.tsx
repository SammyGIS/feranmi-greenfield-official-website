"use client"

import { useState, useEffect } from "react"
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa"
import { useFetchTestimonials } from "@/app/sanity/useFetchPage"
import { urlFor } from "@/app/sanity/utils"
import Image from "next/image"

export default function TestimonialsSection() {
  const { testimonials, loading, error } = useFetchTestimonials()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleTestimonials, setVisibleTestimonials] = useState([])
  const [itemsPerPage, setItemsPerPage] = useState(3)

  // Adjust items per page based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1)
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2)
      } else {
        setItemsPerPage(3)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Update visible testimonials when data changes or pagination changes
  useEffect(() => {
    if (testimonials && testimonials.length > 0) {
      const startIdx = currentIndex
      const endIdx = Math.min(startIdx + itemsPerPage, testimonials.length)
      setVisibleTestimonials(testimonials.slice(startIdx, endIdx))
    }
  }, [testimonials, currentIndex, itemsPerPage])

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => Math.max(0, prevIndex - 1))
  }

  const goToNext = () => {
    if (testimonials) {
      setCurrentIndex((prevIndex) => Math.min(testimonials.length - itemsPerPage, prevIndex + 1))
    }
  }

  const showControls = testimonials && testimonials.length > itemsPerPage

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900">What Our Clients Say</h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-600">
            Don't just take our word for it - hear from our satisfied clients about their experience working with us
          </p>
        </div>

        {loading ? (
          <div className="py-8 text-center">
            <p>Loading testimonials...</p>
          </div>
        ) : error ? (
          <div className="py-8 text-center text-red-500">
            <p>Error loading testimonials. Please try again later.</p>
          </div>
        ) : (
          <div className="relative">
            {showControls && (
              <div className="absolute -left-4 top-1/2 z-10 -translate-y-1/2">
                <button
                  onClick={goToPrevious}
                  disabled={currentIndex === 0}
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg 
                  ${currentIndex === 0 ? "cursor-not-allowed opacity-50" : "hover:bg-emerald-700"}`}
                >
                  <FaChevronLeft />
                </button>
              </div>
            )}

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {visibleTestimonials.map((testimonial, index) => (
                <div
                  key={testimonial._id || index}
                  className="rounded-xl bg-white p-8 shadow-lg transition-shadow duration-300 hover:shadow-2xl"
                >
                  <FaQuoteLeft className="mb-6 h-8 w-8 text-emerald-600" />
                  <p className="mb-6 italic leading-relaxed text-gray-600">"{testimonial.content}"</p>
                  <div className="flex items-center">
                    {testimonial.image ? (
                      <div className="mr-4 h-12 w-12 overflow-hidden rounded-full">
                        <Image
                          src={urlFor(testimonial.image).width(100).height(100).url()}
                          alt={testimonial.name}
                          width={48}
                          height={48}
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                        <span className="text-lg font-bold text-emerald-600">{testimonial.name.charAt(0)}</span>
                      </div>
                    )}
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-emerald-600">{testimonial.position || "Satisfied Client"}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Show placeholder if no testimonials are available */}
              {(!visibleTestimonials || visibleTestimonials.length === 0) && (
                <div className="col-span-3 py-8 text-center">
                  <p>No testimonials available at the moment.</p>
                </div>
              )}
            </div>

            {showControls && (
              <div className="absolute -right-4 top-1/2 z-10 -translate-y-1/2">
                <button
                  onClick={goToNext}
                  disabled={!testimonials || currentIndex >= testimonials.length - itemsPerPage}
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg 
                  ${!testimonials || currentIndex >= testimonials.length - itemsPerPage ? "cursor-not-allowed opacity-50" : "hover:bg-emerald-700"}`}
                >
                  <FaChevronRight />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
