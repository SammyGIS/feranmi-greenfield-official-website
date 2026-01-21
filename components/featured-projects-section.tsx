import Link from "next/link"
import Image from "next/image"
import { FiArrowRight } from "react-icons/fi"
import { useFetchCombinedCompletedProjects } from "@/app/sanity/useFetchPage"
import { urlFor } from "@/app/sanity/utils"

export default function FeaturedProjectsSection() {
  const { completedProjects, loading, error } = useFetchCombinedCompletedProjects()

  // Take only the first 2 projects
  const featuredProjects = completedProjects?.slice(0, 2) || []

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900">Featured Projects</h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-600">
            Showcasing our commitment to excellence across various industries and project types
          </p>
        </div>

        {loading ? (
          <div className="py-8 text-center">
            <p>Loading featured projects...</p>
          </div>
        ) : error ? (
          <div className="py-8 text-center text-red-500">
            <p>Error loading projects. Please try again later.</p>
          </div>
        ) : (
          <>
            <div className="mb-12 grid gap-8 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <div key={project._id} className="group relative overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src={project.images ? urlFor(project.images[1].image).url() : "/placeholder.svg"}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="mb-2 text-2xl font-bold">{project.title}</h3>
                    <p className="">{project.description}</p>
                  </div>
                </div>
              ))}

              {/* Show placeholder if no projects are available */}
              {featuredProjects.length === 0 && (
                <div className="col-span-2 py-8 text-center">
                  <p>No featured projects available at the moment.</p>
                </div>
              )}
            </div>

            <div className="text-center">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-emerald-700"
              >
                View All Projects
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
