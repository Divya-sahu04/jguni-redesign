export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/70 border-b border-white/20 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 py-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            JG University
          </h1>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <a href="#about" className="hover:text-blue-600 transition duration-300">
            About
          </a>

          <a href="#programs" className="hover:text-blue-600 transition duration-300">
            Programs
          </a>

          <a href="#features" className="hover:text-blue-600 transition duration-300">
            Features
          </a>

          <a href="#contact" className="hover:text-blue-600 transition duration-300">
            Contact
          </a>
        </nav>

        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 hover:shadow-xl transition-all duration-300 text-white px-6 py-3 rounded-full font-medium">
          Apply Now
        </button>
      </div>
    </header>
  )
}