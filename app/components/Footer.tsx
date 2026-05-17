export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-gray-900 text-gray-300 px-6 md:px-12 lg:px-24 py-16"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            JG University
          </h3>

          <p className="leading-relaxed text-gray-400">
            Empowering future leaders through modern education and innovation.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>

          <ul className="space-y-3">
            <li>About</li>
            <li>Programs</li>
            <li>Admissions</li>
            <li>Campus</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Programs</h4>

          <ul className="space-y-3">
            <li>Engineering</li>
            <li>Management</li>
            <li>Law</li>
            <li>Design</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>

          <ul className="space-y-3 text-gray-400">
            <li>Ahmedabad, Gujarat</li>
            <li>info@jguni.edu</li>
            <li>+91 9876543210</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500">
        © 2026 JG University Redesign. All rights reserved.
      </div>
    </footer>
  )
}