"use client"

import React, { useState, FormEvent, useRef } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { FiMail, FiPhone, FiMapPin, FiClock } from "react-icons/fi"
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa"
import { contactData } from "@/lib/data"
import { motion, useInView } from "framer-motion"
import emailjs from "@emailjs/browser"

type FormData = {
  name: string
  email: string
  subject: string
  message: string
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const mapRef = useRef(null)
  const isMapInView = useInView(mapRef, { once: true })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      await emailjs.send(
        "service_g4jwp9u", // EmailJS service ID
        "template_s2xj32p", // EmailJS template ID
        {
          from_name: formData.name,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: "feranmigreenfield@gmail.com", // Recipient email
        },
        "s5KIpa94-fCYjJhsn" // EmailJS public key
      )

      setSubmitted(true)
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      })

      // Reset submission status after 5 seconds
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      setError("Failed to send message. Please try again later.")
      console.error("EmailJS Error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="w-full overflow-x-hidden pt-28">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-emerald-900 to-emerald-700 py-20">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container relative z-10 mx-auto px-4 text-center">
            <h1 className="mb-4 text-5xl font-bold text-white">Get in Touch</h1>
            <p className="text-xl text-emerald-100">
              Contact us if you have any enquire or have a project to discuss with us. We are just a call away.
            </p>
          </div>
        </section>

        {/* Contact Cards Section - Added from contact-section component */}
        <section className="bg-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-3">
              {/* Email Card */}
              <div className="rounded-xl bg-white p-6 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                    <FiMail className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Email Us</h4>
                    <p className="text-emerald-600">{contactData.email}</p>
                    <p className="text-sm text-gray-600">We reply within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* Phone Card */}
              <div className="rounded-xl bg-white p-6 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                    <FiPhone className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Have any questions?</h4>
                    <p className="text-emerald-600">{contactData.phone}</p>
                    <p className="text-sm text-gray-600">Call us anytime</p>
                  </div>
                </div>
              </div>

              {/* Address Card */}
              <div className="rounded-xl bg-white p-6 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                    <FiMapPin className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Physical Address</h4>
                    <p className="text-gray-600">{contactData.address}</p>
                    <p className="text-sm text-gray-600">Visit our office</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              {/* Contact Information */}
              <div className="rounded-lg bg-gray-50 p-8">
                <h2 className="mb-8 text-3xl font-bold text-gray-900">Contact Information</h2>

                <div className="mb-8 flex">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <FiMapPin className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <h3 className="mb-2 text-xl font-semibold">Address</h3>
                    <p className="text-gray-600">{contactData.address}</p>
                  </div>
                </div>

                <div className="mb-8 flex">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <FiPhone className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <h3 className="mb-2 text-xl font-semibold">Phone</h3>
                    <p className="text-gray-600">Main: {contactData.phone}</p>
                  </div>
                </div>

                <div className="mb-8 flex">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <FiMail className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <h3 className="mb-2 text-xl font-semibold">Email</h3>
                    <p className="text-gray-600">{contactData.email}</p>
                  </div>
                </div>

                <div className="mb-8 flex">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <FiClock className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <h3 className="mb-2 text-xl font-semibold">Business Hours</h3>
                    <p className="text-gray-600">Monday - Friday: 9:00 AM - 5:00 PM</p>
                    <p className="text-gray-600">Saturday - Sunday: Closed</p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="rounded-lg bg-white p-8 shadow-md">
                <h2 className="mb-8 text-3xl font-bold text-gray-900">Get Free Consultation</h2>

                {submitted ? (
                  <div className="relative mb-6 rounded border border-green-400 bg-green-100 px-4 py-3 text-green-700">
                    <p>Thank you for your message! We will get back to you soon.</p>
                  </div>
                ) : (
                  <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    onSubmit={handleSubmit}
                  >
                    {error && <div className="mb-4 text-center text-red-500">{error}</div>}

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0, duration: 0.5 }}
                      className="mb-6"
                    >
                      <label htmlFor="name" className="mb-2 block font-medium text-gray-700">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-md border border-gray-300 px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                      className="mb-6"
                    >
                      <label htmlFor="email" className="mb-2 block font-medium text-gray-700">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-md border border-gray-300 px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                      className="mb-6"
                    >
                      <label htmlFor="subject" className="mb-2 block font-medium text-gray-700">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full rounded-md border border-gray-300 px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6, duration: 0.5 }}
                      className="mb-6"
                    >
                      <label htmlFor="message" className="mb-2 block font-medium text-gray-700">
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full rounded-md border border-gray-300 px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      ></textarea>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.5 }}
                      className="text-center"
                    >
                      <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={{ scale: loading ? 1 : 1.05 }}
                        whileTap={{ scale: loading ? 1 : 0.95 }}
                        className={`w-full rounded-md bg-emerald-600 px-4 py-3 font-medium text-white transition-all duration-300 ${
                          loading ? "cursor-not-allowed opacity-70" : "hover:bg-emerald-700"
                        }`}
                      >
                        {loading ? "Sending..." : "Send Message"}
                      </motion.button>
                    </motion.div>
                  </motion.form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12 text-center"
            >
              <h2 className="mb-4 text-4xl font-bold text-green-600">Find Us on the Map</h2>
              <p className="text-xl text-gray-700">Our office location on Google Maps</p>
            </motion.div>

            <motion.div
              ref={mapRef}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isMapInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] w-full overflow-hidden rounded-lg shadow-2xl"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126093.7824428987!2d7.367465084910532!3d9.024416368328325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e745f4cd62fd9%3A0x53bd17b4a20ea12b!2sAbuja%2C%20Federal%20Capital%20Territory!5e0!3m2!1sen!2sng!4v1734536828017!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="relative mb-12 text-center text-3xl font-bold after:mx-auto after:mt-4 after:block after:h-1 after:w-12 after:bg-emerald-600 after:content-['']">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto max-w-3xl space-y-6">
              <div className="rounded-lg bg-white p-6 shadow-md">
                <h3 className="mb-2 text-xl font-bold text-emerald-600">What services does FGR provide?</h3>
                <p className="text-gray-700">
                  FGR offers a comprehensive range of civil engineering and construction services including
                  infrastructure development, project management, and consulting services.
                </p>
              </div>

              <div className="rounded-lg bg-white p-6 shadow-md">
                <h3 className="mb-2 text-xl font-bold text-emerald-600">How do I request a quote?</h3>
                <p className="text-gray-700">
                  You can request a quote by filling out our contact form, calling our main office, or sending an email
                  to info@fgrcompany.com with details about your project.
                </p>
              </div>

              <div className="rounded-lg bg-white p-6 shadow-md">
                <h3 className="mb-2 text-xl font-bold text-emerald-600">What is your typical project timeline?</h3>
                <p className="text-gray-700">
                  Project timelines vary based on scope and complexity. After initial consultation, we provide a
                  detailed project plan with milestones and expected completion dates.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
