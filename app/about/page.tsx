"use client"

import React from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { companyData } from "@/lib/data"
import { objectivesData } from "@/lib/data"
import TestimonialsSection from "@/components/testimonials-section"
import TeamSection from "@/components/team-section"

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="w-full overflow-x-hidden pt-28">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-emerald-900 to-emerald-700 py-20">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container relative z-10 mx-auto px-4 text-center">
            <h1 className="mb-4 text-5xl font-bold text-white">About FGR</h1>
            <p className="text-xl text-emerald-100">Building Excellence Across Multiple Industries</p>
          </div>
        </section>

        {/* Company Overview Section - From AboutSection */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="relative mb-12 text-center text-3xl font-bold after:mx-auto after:mt-4 after:block after:h-1 after:w-12 after:bg-emerald-600 after:content-['']">
              Our Company
            </h2>
            <div className="mx-auto max-w-3xl">
              <p className="mb-6 text-lg text-gray-700">
                Feranmi Greenfield Resources Ltd is a diversified company with expertise spanning construction,
                manufacturing, agriculture, energy, and real estate. Our commitment to excellence and innovation has
                made us a trusted partner across various sectors.
              </p>
              <p className="mb-6 text-lg text-gray-700">
                From civil engineering projects to pharmaceutical manufacturing, from agricultural production to real
                estate development, we deliver comprehensive solutions that drive growth and create lasting value for
                our clients and communities.
              </p>
              <div className="mt-10 grid grid-cols-1 gap-8 rounded-lg bg-white p-8 shadow-md md:grid-cols-2">
                <div>
                  <h3 className="mb-4 text-xl font-bold text-emerald-600">Our Experience</h3>
                  <p className="text-4xl font-bold text-gray-900">{companyData?.yearsOfExperience || "13"}</p>
                  <p className="text-lg text-gray-700">Years of Excellence</p>
                </div>
                <div>
                  <h3 className="mb-4 text-xl font-bold text-emerald-600">Industries Served</h3>
                  <ul className="list-inside list-disc space-y-2 text-gray-700">
                    <li>Construction</li>
                    <li>Manufacturing</li>
                    <li>Agriculture</li>
                    <li>Energy</li>
                    <li>Real Estate</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section - From AboutSection */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="relative mb-12 text-center text-3xl font-bold after:mx-auto after:mt-4 after:block after:h-1 after:w-12 after:bg-emerald-600 after:content-['']">
              Our Mission & Vision
            </h2>
            <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
              <div className="rounded-lg bg-white p-8 shadow-md">
                <h3 className="mb-6 text-2xl font-bold text-emerald-600">Our Mission</h3>
                <p className="text-lg text-gray-700">
                  {companyData?.mission ||
                    "To deliver exceptional products and services that exceed our customers' expectations. We are committed to innovation, quality, and sustainability in everything we do."}
                </p>
              </div>

              <div className="rounded-lg bg-white p-8 shadow-md">
                <h3 className="mb-6 text-2xl font-bold text-emerald-600">Our Vision</h3>
                <p className="text-lg text-gray-700">
                  {companyData?.vision ||
                    "To be the most trusted and respected company in our industry, known for innovation, quality, and positive impact on communities."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Objectives Section - From ObjectivesSection */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="relative mb-12 text-center text-3xl font-bold after:mx-auto after:mt-4 after:block after:h-1 after:w-12 after:bg-emerald-600 after:content-['']">
              Our Objectives
            </h2>
            <div className="mb-12 text-center">
              <p className="mx-auto max-w-3xl text-lg text-gray-700">
                We operate across diverse sectors, providing comprehensive solutions tailored to meet the unique needs
                of each industry
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {objectivesData ? (
                objectivesData.map((objective, index) => (
                  <div
                    key={index}
                    className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2"
                  >
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      {/* Render icon if available */}
                      {objective.icon ? (
                        <objective.icon className="h-8 w-8" />
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-8 w-8"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <h3 className="mb-3 text-xl font-bold">{objective.title}</h3>
                    <p className="text-gray-700">{objective.description}</p>
                  </div>
                ))
              ) : (
                // Fallback objectives if data isn't available
                <>
                  <div className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="mb-3 text-xl font-bold">Excellence in Execution</h3>
                    <p className="text-gray-700">
                      We aim to consistently deliver projects that exceed client expectations in terms of quality,
                      timeline, and budget through rigorous planning and meticulous execution.
                    </p>
                  </div>

                  <div className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                    <h3 className="mb-3 text-xl font-bold">Innovation Leadership</h3>
                    <p className="text-gray-700">
                      We're committed to pioneering innovative techniques and sustainable practices that set new
                      standards in the industry and reduce environmental impact.
                    </p>
                  </div>

                  <div className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="mb-3 text-xl font-bold">Community Impact</h3>
                    <p className="text-gray-700">
                      We strive to create positive social impact through local hiring, training programs, and community
                      engagement initiatives in every area where we operate.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* History Timeline */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="relative mb-12 text-center text-3xl font-bold after:mx-auto after:mt-4 after:block after:h-1 after:w-12 after:bg-emerald-600 after:content-['']">
              Our History
            </h2>
            <div className="relative mx-auto max-w-4xl">
              <div className="absolute left-1/2 -ml-px hidden h-full w-0.5 bg-emerald-600 md:block"></div>

              <div className="mb-8 md:grid md:grid-cols-2 md:gap-8">
                <div className="relative mb-8 rounded-lg bg-white p-6 shadow-md md:mb-0 md:mr-4 md:text-right">
                  <h3 className="mb-2 text-xl font-bold text-emerald-600">2010</h3>
                  <p className="text-gray-700">
                    FGR was founded with a vision to transform the industry through innovative approaches.
                  </p>
                  <div className="absolute right-0 top-1/2 -mr-9 -mt-2 hidden h-4 w-4 rounded-full border-4 border-white bg-emerald-600 md:block"></div>
                </div>
                <div className="relative mb-8 rounded-lg bg-white p-6 shadow-md md:col-start-2 md:mb-0 md:ml-4">
                  <h3 className="mb-2 text-xl font-bold text-emerald-600">2015</h3>
                  <p className="text-gray-700">
                    Expanded operations nationwide and launched our flagship product line.
                  </p>
                  <div className="absolute left-0 top-1/2 -ml-9 -mt-2 hidden h-4 w-4 rounded-full border-4 border-white bg-emerald-600 md:block"></div>
                </div>
              </div>

              <div className="mt-8 md:grid md:grid-cols-2 md:gap-8">
                <div className="relative mb-8 rounded-lg bg-white p-6 shadow-md md:mb-0 md:mr-4 md:text-right">
                  <h3 className="mb-2 text-xl font-bold text-emerald-600">2020</h3>
                  <p className="text-gray-700">
                    Celebrated a decade of excellence with the opening of our new headquarters.
                  </p>
                  <div className="absolute right-0 top-1/2 -mr-9 -mt-2 hidden h-4 w-4 rounded-full border-4 border-white bg-emerald-600 md:block"></div>
                </div>
                <div className="relative rounded-lg bg-white p-6 shadow-md md:col-start-2 md:ml-4">
                  <h3 className="mb-2 text-xl font-bold text-emerald-600">Today</h3>
                  <p className="text-gray-700">
                    Continuing to grow and innovate while staying true to our core values.
                  </p>
                  <div className="absolute left-0 top-1/2 -ml-9 -mt-2 hidden h-4 w-4 rounded-full border-4 border-white bg-emerald-600 md:block"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section - Now using TeamSection component */}
        <TeamSection />

        {/* Values Section */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="relative mb-12 text-center text-3xl font-bold after:mx-auto after:mt-4 after:block after:h-1 after:w-12 after:bg-emerald-600 after:content-['']">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
                <h3 className="mb-4 text-center text-xl font-bold text-emerald-600">Innovation</h3>
                <p className="text-center text-gray-700">
                  We constantly seek new and better ways to serve our customers and stay ahead of industry trends.
                </p>
              </div>
              <div className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
                <h3 className="mb-4 text-center text-xl font-bold text-emerald-600">Quality</h3>
                <p className="text-center text-gray-700">
                  We are committed to excellence in everything we produce, ensuring lasting value for our clients.
                </p>
              </div>
              <div className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
                <h3 className="mb-4 text-center text-xl font-bold text-emerald-600">Integrity</h3>
                <p className="text-center text-gray-700">
                  We conduct our business with honesty, transparency, and the highest ethical standards.
                </p>
              </div>
              <div className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
                <h3 className="mb-4 text-center text-xl font-bold text-emerald-600">Sustainability</h3>
                <p className="text-center text-gray-700">
                  We strive to make a positive impact on our environment and communities through responsible practices.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section - Now using Sanity-integrated component */}
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  )
}
