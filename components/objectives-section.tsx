import { objectivesData } from "@/lib/data"

export default function ObjectivesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Objectives</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We operate across diverse sectors, providing comprehensive solutions tailored to meet the unique needs of
            each industry
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {objectivesData.map((objective, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6 group-hover:bg-emerald-500 transition-colors duration-300">
                <objective.icon className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{objective.title}</h3>
              <p className="text-gray-600 leading-relaxed">{objective.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
