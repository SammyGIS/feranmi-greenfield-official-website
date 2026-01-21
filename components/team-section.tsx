"use client"

import Image from "next/image"
import { useFetchTeamMembers } from "@/app/sanity/useFetchPage"
import { urlFor } from "@/app/sanity/utils"

export default function TeamSection() {
  const { teamMembers, loading, error } = useFetchTeamMembers()

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="relative mb-12 text-center text-3xl font-bold after:mx-auto after:mt-4 after:block after:h-1 after:w-12 after:bg-emerald-600 after:content-['']">
          Our Leadership Team
        </h2>

        {loading ? (
          <div className="py-8 text-center">
            <p>Loading team information...</p>
          </div>
        ) : error ? (
          <div className="py-8 text-center text-red-500">
            <p>Error loading team information. Please try again later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {teamMembers && teamMembers.length > 0 ? (
              teamMembers.map((member) => (
                <div
                  key={member._id}
                  className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2"
                >
                  {member.image ? (
                    <div className="mx-auto mb-6 h-32 w-32 overflow-hidden rounded-full">
                      <Image
                        src={urlFor(member.image).width(128).height(128).url()}
                        alt={member.name}
                        width={128}
                        height={128}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="mx-auto mb-6 h-32 w-32 rounded-full bg-gray-300"></div>
                  )}
                  <h3 className="mb-2 text-center text-xl font-bold">{member.name}</h3>
                  <p className="mb-4 text-center italic text-emerald-600">{member.position}</p>
                  <p className="text-center text-gray-700">{member.bio}</p>
                </div>
              ))
            ) : (
              // Fallback content if no team members are available
              <>
                <div className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
                  <div className="mx-auto mb-6 h-32 w-32 rounded-full bg-gray-300"></div>
                  <h3 className="mb-2 text-center text-xl font-bold">Jane Doe</h3>
                  <p className="mb-4 text-center italic text-emerald-600">Chief Executive Officer</p>
                  <p className="text-center text-gray-700">
                    With over 20 years of industry experience, Jane leads our company with vision and integrity.
                  </p>
                </div>
                <div className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
                  <div className="mx-auto mb-6 h-32 w-32 rounded-full bg-gray-300"></div>
                  <h3 className="mb-2 text-center text-xl font-bold">John Smith</h3>
                  <p className="mb-4 text-center italic text-emerald-600">Chief Technology Officer</p>
                  <p className="text-center text-gray-700">
                    John drives our technological innovation and ensures we stay ahead of industry trends.
                  </p>
                </div>
                <div className="rounded-lg bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
                  <div className="mx-auto mb-6 h-32 w-32 rounded-full bg-gray-300"></div>
                  <h3 className="mb-2 text-center text-xl font-bold">Sarah Johnson</h3>
                  <p className="mb-4 text-center italic text-emerald-600">Chief Operations Officer</p>
                  <p className="text-center text-gray-700">
                    Sarah optimizes our operations to deliver maximum value to our customers and stakeholders.
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
