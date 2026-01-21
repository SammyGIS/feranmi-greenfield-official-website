"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { FiCalendar, FiMapPin, FiShare2 } from "react-icons/fi"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ShareModal from "@/components/share-modal"
import { useFetchAllProjects } from "../sanity/useFetchPage"
import { urlFor } from "../sanity/utils"

export default function AllProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | "ongoing" | "completed">("all")
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [showShareModal, setShowShareModal] = useState(false)
  const [filteredProjects, setFilteredProjects] = useState<any[]>([])

  // Fetch all projects
  const { projects, loading, error } = useFetchAllProjects()

  useEffect(() => {
    if (projects) {
      if (activeFilter === "all") {
        setFilteredProjects(projects)
      } else {
        setFilteredProjects(projects.filter((project: any) => project.status === activeFilter))
      }
    }
  }, [projects, activeFilter])

  const handleShareProject = (project: any) => {
    setSelectedProject(project)
    setShowShareModal(true)
  }

  const projectCounts = {
    all: projects?.length || 0,
    ongoing: projects?.filter((p: any) => p.status === "ongoing").length || 0,
    completed: projects?.filter((p: any) => p.status === "completed").length || 0,
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-28">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-900 to-emerald-700 py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-5xl font-bold text-white">All Projects</h1>
          <p className="mx-auto max-w-3xl text-xl text-emerald-100">
            Explore our complete portfolio of construction projects that showcase our commitment to excellence
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div className="mb-12 flex justify-center">
            <div className="rounded-lg bg-white p-2 shadow-lg">
              <button
                onClick={() => setActiveFilter("all")}
                className={`rounded-lg px-8 py-3 font-semibold transition-all duration-300 ${
                  activeFilter === "all"
                    ? "bg-emerald-600 text-white shadow-lg"
                    : "text-gray-600 hover:text-emerald-600"
                }`}
              >
                All Projects ({projectCounts.all})
              </button>
              <button
                onClick={() => setActiveFilter("completed")}
                className={`rounded-lg px-8 py-3 font-semibold transition-all duration-300 ${
                  activeFilter === "completed"
                    ? "bg-emerald-600 text-white shadow-lg"
                    : "text-gray-600 hover:text-emerald-600"
                }`}
              >
                Completed ({projectCounts.completed})
              </button>
              <button
                onClick={() => setActiveFilter("ongoing")}
                className={`rounded-lg px-8 py-3 font-semibold transition-all duration-300 ${
                  activeFilter === "ongoing"
                    ? "bg-emerald-600 text-white shadow-lg"
                    : "text-gray-600 hover:text-emerald-600"
                }`}
              >
                Ongoing ({projectCounts.ongoing})
              </button>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="py-20 text-center">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-emerald-500 border-r-transparent"></div>
              <p className="mt-4 text-gray-600">Loading projects...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="rounded-lg bg-red-50 p-6 text-center">
              <p className="text-red-600">Failed to load projects. Please try again later.</p>
            </div>
          )}

          {/* Projects Grid */}
          {!loading && !error && (
            <div className="grid gap-8 lg:grid-cols-2">
              {filteredProjects &&
                filteredProjects.map((project: any) => (
                  <div
                    key={project._id}
                    className="transform overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                  >
                    {/* Project Image */}
                    <div className="group relative h-64 overflow-hidden">
                      <Image
                        src={
                          project.images && project.images[0] && project.images[0].image
                            ? urlFor(project.images[0].image).url()
                            : "/placeholder.svg"
                        }
                        alt={project.title}
                        width={800}
                        height={400}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute left-4 top-4 flex space-x-2">
                        <span className="rounded-full bg-emerald-600 px-5 py-2 text-xs font-light uppercase text-white">
                          {project.category}
                        </span>
                        <span
                          className={`rounded-full px-5 py-2 text-xs font-light uppercase text-white ${
                            project.status === "ongoing" ? "bg-blue-600" : "bg-green-600"
                          }`}
                        >
                          {project.status === "ongoing" ? "Ongoing" : "Completed"}
                        </span>
                      </div>
                      {project.status === "ongoing" && project.progress && (
                        <div className="absolute bottom-4 left-4">
                          <div className="rounded-lg bg-white/90 px-3 py-1">
                            <span className="text-sm font-semibold text-gray-800">
                              {project.progress.displayProgress} Complete
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Project Content */}
                    <div className="p-6">
                      <h3 className="mb-2 text-2xl font-bold text-gray-900">{project.title}</h3>

                      <div className="mb-4 flex items-center gap-4 text-gray-600">
                        <div className="flex items-center gap-1">
                          <FiMapPin className="h-4 w-4" />
                          <span className="text-sm">{project.location.displayLocation}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FiCalendar className="h-4 w-4" />
                          <span className="text-sm">
                            {project.status === "completed"
                              ? `Completed ${project.timeline.completedYear}`
                              : `Est. completion: ${project.timeline.expectedCompletion}`}
                          </span>
                        </div>
                      </div>

                      <p className="mb-6 line-clamp-3 text-gray-600">{project.description}</p>

                      {/* Project Details */}
                      <div className="mb-6 grid grid-cols-2 gap-4 rounded-lg bg-gray-50 p-4">
                        <div>
                          <span className="text-sm text-gray-500">Area</span>
                          <p className="font-semibold">{project.projectDetails.area}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-500">Duration</span>
                          <p className="font-semibold">{project.timeline.duration}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-500">Client</span>
                          <p className="font-semibold">{project.client.name}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-500">Value</span>
                          <p className="font-semibold">{project.projectValue.displayValue}</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <Link
                          href={`/all-projects/${project._id}`}
                          className="flex-1 rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white transition-colors duration-300 hover:bg-emerald-700"
                        >
                          View Project
                        </Link>
                        <button
                          onClick={() => handleShareProject(project)}
                          className="rounded-lg bg-gray-100 px-4 py-2 text-gray-700 transition-colors duration-300 hover:bg-gray-200"
                        >
                          <FiShare2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filteredProjects?.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-gray-600">No projects found matching your filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Share Modal */}
      {showShareModal && selectedProject && (
        <ShareModal project={selectedProject} onClose={() => setShowShareModal(false)} />
      )}

      <Footer />
    </div>
  )
}
