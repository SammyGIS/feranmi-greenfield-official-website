import Link from "next/link"
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi"
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Company Info */}
          <div className="md:col-span-2">
            <Link href="/" className="mb-4 flex items-center space-x-2">
              <Image src="/logo.png" alt="logo" width={100} height={100} className="w-16 md:w-24" />
            </Link>
            <p className="mb-6 max-w-md text-gray-300">
              Leading civil engineering and construction management company committed to delivering excellence in every
              project we undertake.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 transition-colors duration-300 hover:text-emerald-400">
                <FaFacebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 transition-colors duration-300 hover:text-emerald-400">
                <FaTwitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 transition-colors duration-300 hover:text-emerald-400">
                <FaLinkedin className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 transition-colors duration-300 hover:text-emerald-400">
                <FaInstagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 transition-colors duration-300 hover:text-emerald-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 transition-colors duration-300 hover:text-emerald-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-300 transition-colors duration-300 hover:text-emerald-400">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 transition-colors duration-300 hover:text-emerald-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <FiMapPin className="h-5 w-5 text-emerald-400" />
                <span className="text-gray-300">Abuja, Nigeria</span>
              </li>
              <li className="flex items-center gap-2">
                <FiPhone className="h-5 w-5 text-emerald-400" />
                <span className="text-gray-300">+234 123 456 7890</span>
              </li>
              <li className="flex items-center gap-2">
                <FiMail className="h-5 w-5 text-emerald-400" />
                <span className="text-gray-300">info@feranmigreenfield.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} Feranmi Greenfield Resources Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
