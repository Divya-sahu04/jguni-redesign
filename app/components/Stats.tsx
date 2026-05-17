const stats = [
  {
    number: '15K+',
    label: 'Students',
  },
  {
    number: '120+',
    label: 'Expert Faculty',
  },
  {
    number: '95%',
    label: 'Placement Rate',
  },
  {
    number: '50+',
    label: 'Global Partners',
  },
]

export default function Stats() {
  return (
    <section className="section-padding bg-blue-600 text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {stats.map((item, index) => (
          <div key={index}>
            <h3 className="text-5xl font-bold mb-3">
              {item.number}
            </h3>

            <p className="text-lg text-blue-100">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}