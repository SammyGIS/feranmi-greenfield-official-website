import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Feranmi Greenfield Resources Ltd - Civil Engineering & Construction",
  description:
    "Leading civil engineering and construction management services with commitment, experience, and dedication.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/about" className="text-gray-700 transition-colors hover:text-blue-600">
            About
          </Link>
          <Link href="/contact" className="text-gray-700 transition-colors hover:text-blue-600">
            Contact
          </Link>
        </nav>
        {children}
      </body>
    </html>
  )
}
