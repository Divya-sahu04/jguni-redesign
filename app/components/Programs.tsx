const programs = [
  'Computer Science',
  'Business Administration',
  'Artificial Intelligence',
  'Design & Media',
  'Engineering',
  'Law & Management',
]

export default function Programs() {
  return (
    <section id="programs" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-14 gap-6">
          <div>
            <p className="text-blue-600 font-semibold uppercase tracking-widest mb-3">
              Academic Excellence
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Popular Programs
            </h2>
          </div>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
            View All Courses
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-2xl transition"
            >
              <div className="h-48 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 mb-6"></div>

              <h3 className="text-2xl font-semibold mb-3">
                {program}
              </h3>

              <p className="text-gray-600 mb-6">
                Learn practical skills with real-world applications and expert mentorship.
              </p>

              <button className="text-blue-600 font-semibold hover:underline">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}