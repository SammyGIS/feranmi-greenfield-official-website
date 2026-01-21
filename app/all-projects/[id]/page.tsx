"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { FiArrowLeft, FiCalendar, FiMapPin, FiClock, FiCheckCircle, FiShare2, FiDownload } from "react-icons/fi"
import { BsBuilding, BsRulers } from "react-icons/bs"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ImageGallery from "@/components/image-gallery"
import ShareModal from "@/components/share-modal"
import { FaLeaf } from "react-icons/fa"
import { useFetchProjectById, useFetchAllProjects } from "@/app/sanity/useFetchPage"
import { urlFor } from "@/app/sanity/utils"
import { PortableText } from "@portabletext/react"
import { components } from "@/app/sanity/portableText"

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  const { project, loading, error } = useFetchProjectById(projectId)
  const { projects } = useFetchAllProjects()
  const [showGallery, setShowGallery] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")
  const [relatedProjects, setRelatedProjects] = useState<any[]>([])

  // Determine if project is completed
  const isCompleted = project?.status === "completed"

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"></div>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">Project Not Found</h2>
          <Link
            href="/all-projects"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-emerald-700"
          >
            <FiArrowLeft />
            Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  // Find related projects (same category if possible, otherwise mix)
  const relatedProjectsList = projects
    ? projects
        .filter((p: any) => p._id !== project._id)
        .filter((p: any) => p.category === project.category)
        .slice(0, 2)
    : []

  // If not enough related projects in the same category, add some from other categories
  if (relatedProjectsList.length < 2 && projects) {
    const otherProjects = projects
      .filter((p: any) => p._id !== project._id && p.category !== project.category)
      .slice(0, 2 - relatedProjectsList.length)

    relatedProjectsList.push(...otherProjects)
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
                href="/all-projects"
                className="mb-4 inline-flex items-center gap-2 text-emerald-100 transition-colors hover:text-white"
              >
                <FiArrowLeft className="h-4 w-4" />
                Back to All Projects
              </Link>
              <h1 className="mb-2 text-4xl font-bold text-white md:text-5xl">{project.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-emerald-100">
                <div className="flex items-center gap-1">
                  <FiMapPin className="h-4 w-4" />
                  <span>{project.location.displayLocation}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FiCalendar className="h-4 w-4" />
                  <span>
                    {isCompleted
                      ? `Completed ${project.timeline.completedYear}`
                      : `Expected: ${project.timeline.expectedCompletion}`}
                  </span>
                </div>
                <span className="rounded-full bg-emerald-500 px-3 py-1 text-sm font-semibold text-white">
                  {project.category}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-semibold text-white ${
                    isCompleted ? "bg-green-500" : "bg-blue-500"
                  }`}
                >
                  {isCompleted ? "Completed" : "Ongoing"}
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
                {project.images && project.images[0] && project.images[0].image ? (
                  <Image
                    src={urlFor(project.images[0].image).url()}
                    alt={project.images[0].alt || project.title}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gray-200">
                    <span className="text-gray-500">No image available</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                {project.images && project.images.length > 1 && (
                  <div className="absolute bottom-6 right-6 flex gap-2">
                    {project.images.slice(0, 4).map((_: any, index: number) => (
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
                )}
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
                      {project.detailedDescription ? (
                        <PortableText value={project.detailedDescription} components={components} />
                      ) : (
                        <p>{project.description}</p>
                      )}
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
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">
                          {isCompleted ? "Key Achievements" : "Project Features"}
                        </h3>
                        <ul className="space-y-3">
                          {isCompleted && project.keyAchievements && project.keyAchievements.length > 0 ? (
                            project.keyAchievements.map((item: string, index: number) => (
                              <li key={index} className="flex items-start gap-2">
                                <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                                <span className="text-gray-700">{item}</span>
                              </li>
                            ))
                          ) : project.features && project.features.length > 0 ? (
                            project.features.map((item: string, index: number) => (
                              <li key={index} className="flex items-start gap-2">
                                <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                                <span className="text-gray-700">{item}</span>
                              </li>
                            ))
                          ) : (
                            <li className="flex items-start gap-2">
                              <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                              <span className="text-gray-700">
                                {isCompleted ? "Successfully delivered project" : "Quality construction"}
                              </span>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>

                    {!isCompleted && project.progress && (
                      <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">Project Progress</h3>
                        <div className="mb-2 flex justify-between">
                          <span className="font-medium text-gray-700">Current Progress</span>
                          <span className="font-semibold text-emerald-600">{project.progress.displayProgress}</span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-gray-200">
                          <div
                            className="h-2.5 rounded-full bg-emerald-600"
                            style={{ width: `${project.progress.percentage}%` }}
                          ></div>
                        </div>
                        {project.progress.phases && (
                          <div className="mt-4 grid grid-cols-3 gap-4">
                            <div className="text-center">
                              <div className="text-sm text-gray-500">Planning</div>
                              <div className="font-semibold text-emerald-600">
                                {project.progress.phases.planning || 0}%
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-sm text-gray-500">Construction</div>
                              <div className="font-semibold text-emerald-600">
                                {project.progress.phases.construction || 0}%
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-sm text-gray-500">Finishing</div>
                              <div className="font-semibold text-emerald-600">
                                {project.progress.phases.finishing || 0}%
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {project.timeline && project.timeline.milestones && project.timeline.milestones.length > 0 && (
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
                                <div className="font-semibold">
                                  {isCompleted ? milestone.date : milestone.targetDate || "Planned"}
                                </div>
                                {milestone.description && <p className="mt-1 text-gray-600">{milestone.description}</p>}
                                {!isCompleted && milestone.status && (
                                  <span
                                    className={`mt-2 inline-block rounded-full px-2 py-1 text-xs font-medium ${
                                      milestone.status === "completed"
                                        ? "bg-green-100 text-green-800"
                                        : milestone.status === "in-progress"
                                          ? "bg-blue-100 text-blue-800"
                                          : milestone.status === "delayed"
                                            ? "bg-orange-100 text-orange-800"
                                            : "bg-gray-100 text-gray-800"
                                    }`}
                                  >
                                    {milestone.status === "completed"
                                      ? "Completed"
                                      : milestone.status === "in-progress"
                                        ? "In Progress"
                                        : milestone.status === "delayed"
                                          ? "Delayed"
                                          : "Pending"}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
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
                          {project.projectDetails && (
                            <>
                              <div className="flex justify-between border-b border-gray-100 pb-2">
                                <span className="text-gray-600">Total Area</span>
                                <span className="font-medium text-gray-900">{project.projectDetails.area}</span>
                              </div>
                              {project.projectDetails.floors && (
                                <div className="flex justify-between border-b border-gray-100 pb-2">
                                  <span className="text-gray-600">Number of Floors</span>
                                  <span className="font-medium text-gray-900">{project.projectDetails.floors}</span>
                                </div>
                              )}
                              {project.projectDetails.units && (
                                <div className="flex justify-between border-b border-gray-100 pb-2">
                                  <span className="text-gray-600">Number of Units</span>
                                  <span className="font-medium text-gray-900">{project.projectDetails.units}</span>
                                </div>
                              )}
                              {project.projectDetails.capacity && (
                                <div className="flex justify-between border-b border-gray-100 pb-2">
                                  <span className="text-gray-600">Capacity</span>
                                  <span className="font-medium text-gray-900">{project.projectDetails.capacity}</span>
                                </div>
                              )}
                            </>
                          )}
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
                          {project.features && project.features.length > 0 ? (
                            project.features.map((feature: string, index: number) => (
                              <li key={index} className="flex items-start gap-2">
                                <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                                <span className="text-gray-700">{feature}</span>
                              </li>
                            ))
                          ) : (
                            <>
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
                                <span className="text-gray-700">Advanced infrastructure</span>
                              </li>
                            </>
                          )}
                        </ul>
                      </div>
                    </div>

                    {project.technicalSpecs && (
                      <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">Technical Specifications</h3>
                        <div className="grid gap-6 md:grid-cols-2">
                          <div>
                            {project.technicalSpecs.structuralSystem && (
                              <>
                                <h4 className="mb-3 font-medium text-gray-900">Structural System</h4>
                                <p className="mb-4 text-gray-700">{project.technicalSpecs.structuralSystem}</p>
                              </>
                            )}
                            {project.technicalSpecs.exteriorFinishes && (
                              <>
                                <h4 className="mb-3 font-medium text-gray-900">Exterior Finishes</h4>
                                <p className="text-gray-700">{project.technicalSpecs.exteriorFinishes}</p>
                              </>
                            )}
                          </div>
                          <div>
                            {project.technicalSpecs.mechanicalSystems && (
                              <>
                                <h4 className="mb-3 font-medium text-gray-900">Mechanical Systems</h4>
                                <p className="mb-4 text-gray-700">{project.technicalSpecs.mechanicalSystems}</p>
                              </>
                            )}
                            {project.technicalSpecs.electricalSystems && (
                              <>
                                <h4 className="mb-3 font-medium text-gray-900">Electrical Systems</h4>
                                <p className="text-gray-700">{project.technicalSpecs.electricalSystems}</p>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {project.sustainability && (
                      <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">Sustainability Features</h3>
                        <div className="grid gap-4 md:grid-cols-3">
                          {(isCompleted && project.sustainability.energyEfficiency) ||
                          (!isCompleted && project.sustainability.targetEnergyEfficiency) ? (
                            <div className="rounded-lg bg-emerald-50 p-4">
                              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                                <BsBuilding className="h-5 w-5 text-emerald-600" />
                              </div>
                              <h4 className="mb-2 font-medium text-gray-900">Energy Efficiency</h4>
                              <p className="text-sm text-gray-600">
                                {isCompleted
                                  ? project.sustainability.energyEfficiency.description
                                  : project.sustainability.targetEnergyEfficiency.description}
                              </p>
                            </div>
                          ) : null}

                          {project.sustainability.waterConservation && (
                            <div className="rounded-lg bg-emerald-50 p-4">
                              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                                <BsRulers className="h-5 w-5 text-emerald-600" />
                              </div>
                              <h4 className="mb-2 font-medium text-gray-900">Water Conservation</h4>
                              <p className="text-sm text-gray-600">{project.sustainability.waterConservation}</p>
                            </div>
                          )}

                          {project.sustainability.sustainableMaterials && (
                            <div className="rounded-lg bg-emerald-50 p-4">
                              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                                <FaLeaf className="h-5 w-5 text-emerald-600" />
                              </div>
                              <h4 className="mb-2 font-medium text-gray-900">Sustainable Materials</h4>
                              <p className="text-sm text-gray-600">
                                {project.sustainability.sustainableMaterials.description}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Additional sustainable features */}
                        {(isCompleted &&
                          project.sustainability.sustainableFeatures &&
                          project.sustainability.sustainableFeatures.length > 0) ||
                        (!isCompleted &&
                          project.sustainability.plannedFeatures &&
                          project.sustainability.plannedFeatures.length > 0) ? (
                          <div className="mt-4 rounded-lg bg-emerald-50 p-4">
                            <h4 className="mb-2 font-medium text-gray-900">
                              {isCompleted ? "Sustainable Features" : "Planned Sustainable Features"}
                            </h4>
                            <ul className="space-y-1">
                              {isCompleted
                                ? project.sustainability.sustainableFeatures.map((feature: string, idx: number) => (
                                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                      <FiCheckCircle className="h-4 w-4 text-emerald-600" />
                                      {feature}
                                    </li>
                                  ))
                                : project.sustainability.plannedFeatures.map((feature: string, idx: number) => (
                                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                      <FiCheckCircle className="h-4 w-4 text-emerald-600" />
                                      {feature}
                                    </li>
                                  ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === "gallery" && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="mb-4 text-2xl font-bold text-gray-900">Project Gallery</h2>
                    {project.images && project.images.length > 0 ? (
                      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                        {project.images.map((image: any, index: number) => (
                          <div
                            key={index}
                            className="relative aspect-square cursor-pointer overflow-hidden rounded-lg"
                            onClick={() => setShowGallery(true)}
                          >
                            <Image
                              src={urlFor(image.image).url()}
                              alt={image.alt || `${project.title} - Image ${index + 1}`}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 hover:opacity-100">
                              <div className="rounded-full bg-white/80 p-2">
                                <FiDownload className="h-5 w-5 text-emerald-600" />
                              </div>
                            </div>
                            {image.caption && (
                              <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2">
                                <p className="text-center text-sm text-white">{image.caption}</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500">No gallery images available for this project.</p>
                    )}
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
                  {!isCompleted && project.progress && (
                    <div>
                      <div className="mb-1 flex items-center justify-between">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-emerald-600">{project.progress.displayProgress}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div
                          className="h-2 rounded-full bg-emerald-600"
                          style={{ width: `${project.progress.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Start Date</span>
                    <span className="font-medium text-gray-900">{project.timeline.startDate}</span>
                  </div>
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
                  {project.client.type && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Client Type</span>
                      <span className="font-medium capitalize text-gray-900">{project.client.type}</span>
                    </div>
                  )}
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
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {project.location.city}
                  </span>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {project.location.state}
                  </span>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {project.location.country}
                  </span>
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
      {relatedProjectsList.length > 0 && (
        <section className="bg-gray-100 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-gray-900">Related Projects</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {relatedProjectsList.map((relatedProject: any) => (
                <Link
                  key={relatedProject._id}
                  href={`/all-projects/${relatedProject._id}`}
                  className="group overflow-hidden rounded-xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
                >
                  <div className="relative h-64">
                    {relatedProject.images && relatedProject.images[0] && relatedProject.images[0].image ? (
                      <Image
                        src={urlFor(relatedProject.images[0].image).url()}
                        alt={relatedProject.images[0].alt || relatedProject.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gray-200">
                        <span className="text-gray-500">No image available</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <span className="rounded-full bg-emerald-500 px-2 py-1 text-xs font-medium text-white">
                        {relatedProject.category}
                      </span>
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-medium text-white ${
                          relatedProject.status === "completed" ? "bg-green-500" : "bg-blue-500"
                        }`}
                      >
                        {relatedProject.status === "completed" ? "Completed" : "Ongoing"}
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
                        <span className="text-sm">{relatedProject.location.displayLocation}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiClock className="h-4 w-4" />
                        <span className="text-sm">{relatedProject.timeline.duration}</span>
                      </div>
                    </div>
                    <p className="line-clamp-2 text-gray-600">{relatedProject.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Image Gallery Modal */}
      {showGallery && project && <ImageGallery project={project} onClose={() => setShowGallery(false)} />}

      {/* Share Modal */}
      {showShareModal && <ShareModal project={project} onClose={() => setShowShareModal(false)} />}

      <Footer />
    </div>
  )
}
