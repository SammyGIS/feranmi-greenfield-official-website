"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { FiArrowLeft, FiCalendar, FiMapPin, FiClock, FiCheckCircle, FiShare2, FiDownload } from "react-icons/fi"
import { BsBuilding, BsRulers } from "react-icons/bs"
import { projectsData } from "@/lib/data"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ImageGallery from "@/components/image-gallery"
import ShareModal from "@/components/share-modal"
import { FaLeaf } from "react-icons/fa"
import { client } from "@/app/sanity/sanity"
import { urlFor } from "@/app/sanity/utils"
import { components } from "@/app/sanity/portableText"
import { PortableText } from "@portabletext/react"

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [project, setProject] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [completedProject, setCompletedProject] = useState<any>(null)
  const [ongoingProject, setOngoingProject] = useState<any>(null)
  const [showGallery, setShowGallery] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    console.log(params)
    const projectId = params.id

    async function fetchCompletedProject() {
      const fetchedProject = await client.fetch(`*[_type == "completedProject" && _id == '${projectId}'][0]`, {
        projectId,
      })
      setCompletedProject(fetchedProject)
      setLoading(false)
    }
    fetchCompletedProject()

    async function fetchOngoingProject() {
      const fetchedProject = await client.fetch(`*[_type == "ongoingProject" && _id == '${projectId}'][0]`, {
        projectId,
      })
      setOngoingProject(fetchedProject)
      setLoading(false)
    }
    fetchOngoingProject()

    if (completedProject?._id === projectId) {
      setProject(completedProject)
    } else if (ongoingProject?._id === projectId) {
      setProject(ongoingProject)
    } else {
      // Handle project not found
      console.log("Project not found with ID:", projectId)
      // router.push("/projects")
    }

    console.log("Project fetched:", project)

    setLoading(false)
  }, [params.id, completedProject, ongoingProject, router])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"></div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">Project Not Found</h2>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-emerald-700"
          >
            <FiArrowLeft />
            Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  const isCompleted = completedProject?._id === project._id

  // Related projects (excluding current project)
  const relatedProjects = isCompleted
    ? projectsData.completed.filter((p) => p.id !== project.id).slice(0, 2)
    : projectsData.ongoing.filter((p) => p.id !== project.id).slice(0, 2)

  // If not enough related projects in the same category, add some from the other category
  if (relatedProjects.length < 2) {
    const otherCategoryProjects = isCompleted
      ? projectsData.ongoing.slice(0, 2 - relatedProjects.length)
      : projectsData.completed.slice(0, 2 - relatedProjects.length)
    relatedProjects.push(...otherCategoryProjects)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-28">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-900 to-emerald-700 pb-16 pt-24">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <Link
                href="/projects"
                className="mb-4 inline-flex items-center gap-2 text-emerald-100 transition-colors hover:text-white"
              >
                <FiArrowLeft className="h-4 w-4" />
                Back to Projects
              </Link>
              <h1 className="mb-2 text-4xl font-bold text-white md:text-5xl">{project.title}</h1>
              <div className="flex items-center gap-4 text-emerald-100">
                <div className="flex items-center gap-1">
                  <FiMapPin className="h-4 w-4" />
                  <span>{project.location.displayLocation}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FiCalendar className="h-4 w-4" />
                  <span>{isCompleted ? project.completedDate : project.expectedCompletion}</span>
                </div>
                <span className="rounded-full bg-emerald-500 px-3 py-1 text-sm font-semibold text-white">
                  {project.category}
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowShareModal(true)}
                className="flex items-center gap-2 rounded-lg bg-white/20 px-4 py-2 text-white transition-colors duration-300 hover:bg-white/30"
              >
                <FiShare2 className="h-5 w-5" />
                Share
              </button>
              <button
                onClick={() => setShowGallery(true)}
                className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-white transition-colors duration-300 hover:bg-emerald-600"
              >
                <FiDownload className="h-5 w-5" />
                View Gallery
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              {/* Featured Image */}
              <div className="relative mb-8 h-[400px] overflow-hidden rounded-xl shadow-lg">
                <Image
                  src={
                    project.images && project.images[0] && project.images[0].image
                      ? urlFor(project.images[0].image).url()
                      : "/placeholder.svg"
                  }
                  alt={project.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 right-6 flex gap-2">
                  {project.images.slice(0, 4).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setShowGallery(true)}
                      className={`h-3 w-3 rounded-full ${index === 0 ? "bg-white" : "bg-white/50"}`}
                    ></button>
                  ))}
                  {project.images.length > 4 && (
                    <button
                      onClick={() => setShowGallery(true)}
                      className="rounded-full bg-white/80 px-2 text-xs text-emerald-900"
                    >
                      +{project.images.length - 4}
                    </button>
                  )}
                </div>
              </div>

              {/* Tabs Navigation */}
              <div className="mb-8 flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`px-6 py-3 text-sm font-medium transition-colors ${
                    activeTab === "overview"
                      ? "border-b-2 border-emerald-600 text-emerald-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab("details")}
                  className={`px-6 py-3 text-sm font-medium transition-colors ${
                    activeTab === "details"
                      ? "border-b-2 border-emerald-600 text-emerald-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Project Details
                </button>
                <button
                  onClick={() => setActiveTab("gallery")}
                  className={`px-6 py-3 text-sm font-medium transition-colors ${
                    activeTab === "gallery"
                      ? "border-b-2 border-emerald-600 text-emerald-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Gallery
                </button>
              </div>

              {/* Tab Content */}
              <div className="mb-12">
                {activeTab === "overview" && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="mb-4 text-2xl font-bold text-gray-900">Project Overview</h2>
                    <div className="prose mb-6 max-w-none text-gray-700">
                      <PortableText value={project.detailedDescription} components={components} />
                    </div>

                    <div className="mb-8 grid gap-6 md:grid-cols-2">
                      <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">Project Scope</h3>
                        <ul className="space-y-3">
                          {project.projectScope && project.projectScope.length > 0 ? (
                            project.projectScope.map((item: string, index: number) => (
                              <li key={index} className="flex items-start gap-2">
                                <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                                <span className="text-gray-700">{item}</span>
                              </li>
                            ))
                          ) : (
                            <li className="text-gray-500">No specific project scope defined.</li>
                          )}
                        </ul>
                      </div>

                      <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">Key Achievements</h3>
                        <ul className="space-y-3">
                          <li className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                            <span className="text-gray-700">
                              {isCompleted ? "Completed on schedule" : "On track for timely completion"}
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                            <span className="text-gray-700">
                              {isCompleted ? "Delivered within budget" : "Maintaining budget constraints"}
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                            <span className="text-gray-700">Implemented sustainable building practices</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                            <span className="text-gray-700">Exceeded client quality expectations</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                            <span className="text-gray-700">Zero safety incidents during construction</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {!isCompleted && (
                      <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">Project Progress</h3>
                        <div className="mb-2 flex justify-between">
                          <span className="font-medium text-gray-700">Current Progress</span>
                          <span className="font-semibold text-emerald-600">{project.progress.displayProgress}</span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-gray-200">
                          <div
                            className="h-2.5 rounded-full bg-emerald-600"
                            style={{ width: project.progress.percentage }}
                          ></div>
                        </div>
                        <div className="mt-4 grid grid-cols-3 gap-4">
                          <div className="text-center">
                            <div className="text-sm text-gray-500">Planning</div>
                            <div className="font-semibold text-emerald-600">100%</div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-gray-500">Construction</div>
                            <div className="font-semibold text-emerald-600">
                              {Number.parseInt(project.progress.percentage) > 30
                                ? Number.parseInt(project.progress.percentage)
                                : "30"}
                              %
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-gray-500">Finishing</div>
                            <div className="font-semibold text-gray-400">
                              {Number.parseInt(project.progress.percentage) > 70
                                ? Number.parseInt(project.progress.percentage) - 70
                                : "0"}
                              %
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                      <h3 className="mb-4 text-lg font-semibold text-gray-900">Project Timeline</h3>
                      <div className="relative">
                        <div className="absolute bottom-0 left-4 top-0 w-0.5 bg-gray-200"></div>
                        <div className="space-y-8">
                          {project.timeline.milestones.map((milestone: any, index: number) => (
                            <div key={index} className="relative pl-12">
                              <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
                                <div className="h-3 w-3 rounded-full bg-emerald-600"></div>
                              </div>
                              <div className="mb-1 text-sm text-gray-500">{milestone.title}</div>
                              <div className="font-semibold">{milestone.date}</div>
                              <p className="mt-1 text-gray-600">{milestone.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "details" && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="mb-4 text-2xl font-bold text-gray-900">Project Details</h2>

                    <div className="mb-8 grid gap-6 md:grid-cols-2">
                      <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">Specifications</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span className="text-gray-600">Total Area</span>
                            <span className="font-medium text-gray-900">{project.projectDetails.area}</span>
                          </div>
                          <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span className="text-gray-600">Project Duration</span>
                            <span className="font-medium text-gray-900">{project.timeline.duration}</span>
                          </div>
                          <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span className="text-gray-600">Client</span>
                            <span className="font-medium text-gray-900">{project.client.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Project Value</span>
                            <span className="font-medium text-gray-900">{project.projectValue.displayValue}</span>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">Features</h3>
                        <ul className="space-y-3">
                          <li className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                            <span className="text-gray-700">Modern architectural design</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                            <span className="text-gray-700">Energy-efficient systems</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                            <span className="text-gray-700">Advanced security infrastructure</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                            <span className="text-gray-700">Sustainable building materials</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                            <span className="text-gray-700">Landscaped outdoor spaces</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
                      <h3 className="mb-4 text-lg font-semibold text-gray-900">Technical Specifications</h3>
                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <h4 className="mb-3 font-medium text-gray-900">Structural System</h4>
                          <p className="mb-4 text-gray-700">
                            Reinforced concrete frame with post-tensioned slabs for maximum durability and structural
                            integrity.
                          </p>

                          <h4 className="mb-3 font-medium text-gray-900">Exterior Finishes</h4>
                          <p className="text-gray-700">
                            Combination of curtain wall glazing, architectural precast concrete panels, and
                            high-performance cladding systems.
                          </p>
                        </div>

                        <div>
                          <h4 className="mb-3 font-medium text-gray-900">Mechanical Systems</h4>
                          <p className="mb-4 text-gray-700">
                            Variable refrigerant flow (VRF) HVAC system with energy recovery ventilators for optimal
                            energy efficiency.
                          </p>

                          <h4 className="mb-3 font-medium text-gray-900">Electrical Systems</h4>
                          <p className="text-gray-700">
                            Smart building management system with automated lighting controls and backup power
                            generation.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                      <h3 className="mb-4 text-lg font-semibold text-gray-900">Sustainability Features</h3>
                      <div className="grid gap-4 md:grid-cols-3">
                        <div className="rounded-lg bg-emerald-50 p-4">
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                            <BsBuilding className="h-5 w-5 text-emerald-600" />
                          </div>
                          <h4 className="mb-2 font-medium text-gray-900">Energy Efficiency</h4>
                          <p className="text-sm text-gray-600">
                            30% reduction in energy consumption compared to conventional buildings
                          </p>
                        </div>

                        <div className="rounded-lg bg-emerald-50 p-4">
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                            <BsRulers className="h-5 w-5 text-emerald-600" />
                          </div>
                          <h4 className="mb-2 font-medium text-gray-900">Water Conservation</h4>
                          <p className="text-sm text-gray-600">Rainwater harvesting and greywater recycling systems</p>
                        </div>

                        <div className="rounded-lg bg-emerald-50 p-4">
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                            <FaLeaf className="h-5 w-5 text-emerald-600" />
                          </div>
                          <h4 className="mb-2 font-medium text-gray-900">Sustainable Materials</h4>
                          <p className="text-sm text-gray-600">
                            60% of materials sourced locally with recycled content
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "gallery" && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="mb-4 text-2xl font-bold text-gray-900">Project Gallery</h2>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                      {project.images.map((image: string, index: number) => (
                        <div
                          key={index}
                          className="relative aspect-square cursor-pointer overflow-hidden rounded-lg"
                          onClick={() => setShowGallery(true)}
                        >
                          <Image
                            src={urlFor(image.image).url() || "/placeholder.svg"}
                            alt={`${project.title} - Image ${index + 1}`}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 hover:opacity-100">
                            <div className="rounded-full bg-white/80 p-2">
                              <FiDownload className="h-5 w-5 text-emerald-600" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div>
              {/* Project Status Card */}
              <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">Project Status</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Status</span>
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${
                        isCompleted ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {isCompleted ? "Completed" : "In Progress"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Category</span>
                    <span className="font-medium capitalize text-gray-900">{project.category}</span>
                  </div>
                  {!isCompleted && (
                    <div>
                      <div className="mb-1 flex items-center justify-between">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-emerald-600">{project.progress.displayProgress}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div
                          className="h-2 rounded-full bg-emerald-600"
                          style={{ width: project.progress.percentage }}
                        ></div>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">{isCompleted ? "Completed Date" : "Expected Completion"}</span>
                    <span className="font-medium text-gray-900">
                      {isCompleted ? project.timeline.completedDate : project.timeline.expectedCompletion}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-medium text-gray-900">{project.timeline.duration}</span>
                  </div>
                </div>
              </div>

              {/* Client Information */}
              <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">Client Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Client</span>
                    <span className="font-medium text-gray-900">{project.client.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Project Value</span>
                    <span className="font-medium text-gray-900">{project.projectValue.displayValue}</span>
                  </div>
                </div>
              </div>

              {/* Location Information */}
              <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">Location</h3>
                <div className="flex items-center gap-2 text-gray-700">
                  <FiMapPin className="h-5 w-5 text-emerald-600" />
                  <span>{project.location.displayLocation}</span>
                </div>
              </div>

              {/* Contact CTA */}
              <div className="rounded-xl bg-emerald-50 p-6 shadow-sm">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">Interested in a similar project?</h3>
                <p className="mb-4 text-gray-600">
                  Contact our team to discuss how we can help bring your vision to life.
                </p>
                <Link
                  href="/contact"
                  className="block w-full rounded-lg bg-emerald-600 py-3 text-center font-medium text-white transition-colors duration-300 hover:bg-emerald-700"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects Section */}
      <section className="bg-gray-100 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-gray-900">Related Projects</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {relatedProjects.map((relatedProject) => (
              <Link
                key={relatedProject.id}
                href={`/projects/${relatedProject.id}`}
                className="group overflow-hidden rounded-xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="relative h-64">
                  <Image
                    src={relatedProject.images[0] || "/placeholder.svg"}
                    alt={relatedProject.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="rounded-full bg-emerald-500 px-2 py-1 text-xs font-medium text-white">
                      {relatedProject.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-semibold text-gray-900 transition-colors group-hover:text-emerald-600">
                    {relatedProject.title}
                  </h3>
                  <div className="mb-3 flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <FiMapPin className="h-4 w-4" />
                      <span className="text-sm">{relatedProject.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FiClock className="h-4 w-4" />
                      <span className="text-sm">{relatedProject.details.duration}</span>
                    </div>
                  </div>
                  <p className="line-clamp-2 text-gray-600">{relatedProject.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery Modal */}
      {showGallery && project && <ImageGallery project={project} onClose={() => setShowGallery(false)} />}

      {/* Share Modal */}
      {showShareModal && project && <ShareModal project={project} onClose={() => setShowShareModal(false)} />}

      <Footer />
    </div>
  )
}
