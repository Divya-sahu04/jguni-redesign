const features = [
  {
    title: 'Industry Curriculum',
    desc: 'Courses designed with modern industry standards.',
  },
  {
    title: 'Expert Faculty',
    desc: 'Learn from experienced mentors and professionals.',
  },
  {
    title: 'Smart Campus',
    desc: 'Modern classrooms and advanced digital infrastructure.',
  },
]

export default function Features() {
  return (
    <section id="features" className="section-padding bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">
          Why Choose Us?
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto">
          Empowering students with innovation, creativity, and practical skills.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 hover:bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-2xl transition duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl mb-6">
              🚀
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              {item.title}
            </h3>

            <p className="text-gray-600 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}