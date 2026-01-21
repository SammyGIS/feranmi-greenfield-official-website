"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ObjectivesSection from "@/components/objectives-section"
import FeaturedProjectsSection from "@/components/featured-projects-section"
import TestimonialsSection from "@/components/testimonials-section"
import ContactSection from "@/components/contact-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ObjectivesSection />
      <FeaturedProjectsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
