import Link from "next/link"
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi"
import { contactData } from "@/lib/data"

export default function ContactSection() {
  return (
    <section className="py-20 bg-emerald-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Start Your Project Now</h2>
            <h3 className="text-2xl font-semibold text-emerald-100 mb-6">CONTACT US TODAY</h3>
            <p className="text-emerald-100 mb-8 text-lg">
              Contact us if you have any enquire or have a project to discuss with us. We are just a call away
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-white text-emerald-600 hover:bg-emerald-50 px-8 py-4 rounded-lg font-semibold transition-colors duration-300 text-center"
              >
                Get Free Consultation
              </Link>
              <Link
                href="/projects"
                className="border-2 border-white text-white hover:bg-white hover:text-emerald-600 px-8 py-4 rounded-lg font-semibold transition-all duration-300 text-center"
              >
                View Our Portfolio
              </Link>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <FiMail className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Email Us</h4>
                  <p className="text-emerald-600">{contactData.email}</p>
                  <p className="text-sm text-gray-600">We reply within 24 hours</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <FiPhone className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Have any questions?</h4>
                  <p className="text-emerald-600">{contactData.phone}</p>
                  <p className="text-sm text-gray-600">Call us anytime</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <FiMapPin className="w-6 h-6 text-emerald-600" />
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
      </div>
    </section>
  )
}
