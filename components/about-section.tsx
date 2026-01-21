import Image from "next/image"
import { companyData } from "@/lib/data"

export default function AboutSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-4xl font-bold text-gray-900">Building Excellence Across Multiple Industries</h2>
            <p className="mb-6 text-lg text-gray-600">
              Feranmi Greenfield Resources Ltd is a diversified company with expertise spanning construction,
              manufacturing, agriculture, energy, and real estate. Our commitment to excellence and innovation has made
              us a trusted partner across various sectors.
            </p>
            <p className="mb-8 text-lg text-gray-600">
              From civil engineering projects to pharmaceutical manufacturing, from agricultural production to real
              estate development, we deliver comprehensive solutions that drive growth and create lasting value for our
              clients and communities.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="mb-2 font-semibold text-gray-900">Our Mission</h4>
                <p className="text-gray-600">{companyData.mission}</p>
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-gray-900">Our Vision</h4>
                <p className="text-gray-600">{companyData.vision}</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <Image
              src="/about.jpg"
              alt="Feranmi Greenfield team at work"
              width={600}
              height={500}
              className="rounded-xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 rounded-xl bg-emerald-600 p-6 text-white">
              <div className="text-3xl font-bold">{companyData.yearsOfExperience}</div>
              <div className="text-emerald-100">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
