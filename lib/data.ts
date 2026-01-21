import { BsBuilding, BsTruck, BsPerson, BsLightbulb, BsHouseDoor, BsGear, BsHospital, BsShop } from "react-icons/bs"
import { FiUsers, FiAward, FiTrendingUp } from "react-icons/fi"
import { FaLeaf } from "react-icons/fa"

// Homepage Stats Data
export const statsData = [
  { icon: BsBuilding, label: "Projects Completed", value: "150+" },
  { icon: FiUsers, label: "Happy Clients", value: "200+" },
  { icon: FiAward, label: "Years Experience", value: "15+" },
  { icon: FiTrendingUp, label: "Success Rate", value: "98%" },
]

// Homepage Objectives Data
export const objectivesData = [
  {
    icon: BsTruck,
    title: "Construction and Engineering Services",
    description:
      "We specialize in electrical, mechanical, and civil engineering projects. This includes constructing roads, bridges, and buildings, as well as the development and improvement of existing infrastructures such as streets, gardens, and public spaces.",
  },
  {
    icon: BsGear,
    title: "Manufacturing and Wholesale/Retail Services",
    description:
      "We are involved in the manufacturing and distribution of pharmaceutical and chemical products. This includes antibiotics, medicinal preparations, and various synthetic materials like dyes, cosmetics, paints, pigments, oils, and resins.",
  },
  {
    icon: BsPerson,
    title: "General Contracting",
    description:
      "Feranmi Greenfield Resources is actively engaged in general contracting and the supply of goods and services both nationally and internationally. We are equipped to handle various contracts, tenders, and logistics for clients across different industries.",
  },
  {
    icon: FaLeaf,
    title: "Agriculture and Food Production",
    description:
      "The company is also dedicated to agro-allied services, including the farming and processing of agricultural products, livestock management, and food production. We are invested in the entire agricultural value chain from cultivation to food processing.",
  },
  {
    icon: BsLightbulb,
    title: "Petroleum and Energy Products",
    description:
      "Our operations also include the marketing and supply of petroleum products, kerosene, and other oil-related goods.",
  },
  {
    icon: BsHouseDoor,
    title: "Real Estate and Property Development",
    description:
      "Feranmi Greenfield Resources Ltd has a keen interest in real estate development, management, and the facilitation of property sales and investments. We aim to develop and manage properties that add value to communities and businesses alike.",
  },
]

// Homepage Testimonials Data
export const testimonialsData = [
  {
    name: "John D.",
    content:
      "Working with Feranmi Greenfield Resources Ltd was a fantastic experience. Their team was professional, efficient, and delivered high-quality work on time. Our new office building is exactly what we envisioned, and we couldn't be happier!",
  },
  {
    name: "Michael R.",
    content:
      "From start to finish, Feranmi Greenfield Resources Ltd exceeded our expectations. Their communication was excellent, and they kept us informed every step of the way. The final result was a beautiful home that we are proud to live in.",
  },
  {
    name: "Emily T.",
    content:
      "The team at Feranmi Greenfield Resources Ltd was incredible to work with. They handled our commercial renovation project with professionalism and expertise. The project was completed on time and within budget, and the quality of work was top-notch.",
  },
]

// Projects Page Data
export const projectsData = {
  completed: [
    {
      id: 1,
      title: "Modern Medical Center",
      category: "Healthcare",
      location: "Lagos, Nigeria",
      completedDate: "2024",
      description:
        "A state-of-the-art medical facility featuring advanced emergency care units, modern surgical suites, and patient-centered design. The project incorporates sustainable building practices and cutting-edge medical technology infrastructure.",
      details: {
        area: "15,000 sqm",
        duration: "18 months",
        client: "Lagos State Government",
        value: "₦2.5 Billion",
      },
      images: [
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
      ],
      icon: BsHospital,
    },
    {
      id: 2,
      title: "Commercial Business Complex",
      category: "Commercial",
      location: "Abuja, Nigeria",
      completedDate: "2023",
      description:
        "A multi-purpose commercial complex housing retail spaces, offices, and conference facilities. The design emphasizes energy efficiency and modern architectural aesthetics while providing flexible spaces for various business needs.",
      details: {
        area: "12,000 sqm",
        duration: "15 months",
        client: "Greenfield Investments",
        value: "₦1.8 Billion",
      },
      images: [
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
      ],
      icon: BsBuilding,
    },
    {
      id: 3,
      title: "Luxury Residential Estate",
      category: "Residential",
      location: "Port Harcourt, Nigeria",
      completedDate: "2023",
      description:
        "An exclusive residential development featuring luxury homes with modern amenities, landscaped gardens, and community facilities. The project emphasizes privacy, security, and sustainable living.",
      details: {
        area: "25,000 sqm",
        duration: "24 months",
        client: "Elite Properties Ltd",
        value: "₦3.2 Billion",
      },
      images: [
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
      ],
      icon: BsHouseDoor,
    },
  ],
  ongoing: [
    {
      id: 4,
      title: "Metropolitan Shopping Mall",
      category: "Retail",
      location: "Kano, Nigeria",
      expectedCompletion: "Q3 2025",
      progress: "65%",
      description:
        "A large-scale shopping and entertainment complex featuring retail stores, restaurants, cinema, and recreational facilities. The project aims to become the premier shopping destination in Northern Nigeria.",
      details: {
        area: "30,000 sqm",
        duration: "30 months",
        client: "Metro Development Corp",
        value: "₦4.5 Billion",
      },
      images: [
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
      ],
      icon: BsShop,
    },
    {
      id: 5,
      title: "University Science Complex",
      category: "Educational",
      location: "Ibadan, Nigeria",
      expectedCompletion: "Q1 2026",
      progress: "40%",
      description:
        "A comprehensive science and research facility for a leading university, featuring modern laboratories, lecture halls, and research centers. The project supports advanced scientific education and research.",
      details: {
        area: "20,000 sqm",
        duration: "36 months",
        client: "University of Ibadan",
        value: "₦3.8 Billion",
      },
      images: [
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
      ],
      icon: BsBuilding,
    },
  ],
}

// Contact Information Data
export const contactData = {
  email: "info@feranmigreenfield.com",
  phone: "+234 802 955 0118",
  address: "Suite 2 Trow Plaza Jabi Abuja",
}

// Company Information Data
export const companyData = {
  name: "Feranmi Greenfield Resources Ltd",
  tagline: "COMMITMENT. EXPERIENCE. DEDICATION.",
  description:
    "Leading civil engineering and construction management services with comprehensive solutions across multiple industries",
  mission:
    "To deliver exceptional services across multiple industries while maintaining the highest standards of quality and professionalism.",
  vision:
    "To be the leading diversified company in Nigeria, known for innovation, reliability, and sustainable growth.",
  yearsOfExperience: "15+",
  foundedYear: 2009,
}

// Recent News Data
export const newsData = [
  {
    id: 1,
    title: "New Medical Center Project Launched",
    date: "December 15, 2024",
    excerpt:
      "We're excited to announce the commencement of a state-of-the-art medical center in Kano, featuring advanced healthcare facilities.",
    image: "/placeholder.svg?height=200&width=300",
    category: "Project Launch",
  },
  {
    id: 2,
    title: "Sustainability Initiative Launched",
    date: "December 10, 2024",
    excerpt:
      "Feranmi Greenfield introduces new eco-friendly construction practices and sustainable building materials in all projects.",
    image: "/placeholder.svg?height=200&width=300",
    category: "Sustainability",
  },
  {
    id: 3,
    title: "Award for Excellence in Construction",
    date: "December 5, 2024",
    excerpt:
      "Recognized by the Nigerian Institute of Building for outstanding contribution to the construction industry.",
    image: "/placeholder.svg?height=200&width=300",
    category: "Awards",
  },
]

// Navigation Data
export const navigationData = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
]

// Social Media Data
export const socialMediaData = [
  { name: "Facebook", url: "https://facebook.com/feranmigreenfield" },
  { name: "Twitter", url: "https://twitter.com/feranmigreenfield" },
  { name: "LinkedIn", url: "https://linkedin.com/company/feranmigreenfield" },
  { name: "Instagram", url: "https://instagram.com/feranmigreenfield" },
]

// Hero Slideshow Images
export const heroSlideshowImages = [
  "/placeholder.svg?height=1080&width=1920",
  "/placeholder.svg?height=1080&width=1920",
  "/placeholder.svg?height=1080&width=1920",
  "/placeholder.svg?height=1080&width=1920",
]
