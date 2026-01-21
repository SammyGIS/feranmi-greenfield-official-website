"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi"
import { urlFor } from "@/app/sanity/utils"

interface ImageGalleryProps {
  project: {
    title: string
    images: string[]
  }
  onClose: () => void
}

export default function ImageGallery({ project, onClose }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") previousImage()
      if (e.key === "ArrowRight") nextImage()
    }

    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "unset"
    }
  }, [])

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % project?.images.length)
  }

  const previousImage = () => {
    setCurrentIndex((prev) => (prev - 1 + project?.images.length) % project?.images.length)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
      >
        <FiX className="h-6 w-6" />
      </button>

      {/* Navigation Buttons */}
      {project?.images.length > 1 && (
        <>
          <button
            onClick={previousImage}
            className="absolute left-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 md:left-8"
          >
            <FiChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 md:right-8"
          >
            <FiChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      {/* Main Image */}
      <div className="relative max-h-[80vh] max-w-5xl">
        <div className="relative h-[60vh] w-full md:h-[80vh]">
          <Image
            src={urlFor(project?.images[currentIndex].image).url() || "/placeholder.svg"}
            alt={`${project.title} - Image ${currentIndex + 1}`}
            height={1000}
            width={1000}
            className="object-contain"
            priority
          />
        </div>
        {project?.images[currentIndex].caption && (
          <div className="mt-4 text-center">
            <p className="text-white">{project?.images[currentIndex].caption}</p>
            {project?.images[currentIndex].dateTaken && (
              <p className="mt-1 text-sm text-gray-400">Taken: {project?.images[currentIndex].dateTaken}</p>
            )}
          </div>
        )}
      </div>

      {/* Image Counter */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 transform rounded-full bg-white/10 px-4 py-2 text-white">
        {currentIndex + 1} / {project?.images.length}
      </div>

      {/* Thumbnail Navigation */}
      {project?.images.length > 1 && (
        <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
          {project?.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 w-2 rounded-full ${index === currentIndex ? "bg-white" : "bg-white/30"}`}
            ></button>
          ))}
        </div>
      )}
    </div>
  )
}
