export default function Hero() {
    <section className="relative overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white pt-24">

      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center px-6 md:px-12 lg:px-24 relative z-10">

        <div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-5 py-2 rounded-full mb-8 backdrop-blur-lg">
            <span className="w-2 h-2 rounded-full bg-green-400"></span>
            <span className="text-sm tracking-wide">
              Admissions Open 2026
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
            Build a
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Future Without Limits
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10 max-w-xl">
            Experience world-class education with innovation-driven programs,
            expert faculty, and a vibrant campus designed for tomorrow's leaders.
          </p>

          <div className="flex flex-wrap gap-5 mb-12">
            <button className="bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-all duration-300 shadow-2xl shadow-blue-500/30">
              Explore Courses
            </button>

            <button className="border border-white/20 backdrop-blur-md bg-white/5 hover:bg-white/10 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300">
              Campus Tour
            </button>
          </div>

          <div className="flex gap-10 flex-wrap">
            <div>
              <h3 className="text-3xl font-bold text-cyan-300">
                15K+
              </h3>
              <p className="text-gray-400 mt-1">Students</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-300">
                95%
              </h3>
              <p className="text-gray-400 mt-1">Placement Rate</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-300">
                120+
              </h3>
              <p className="text-gray-400 mt-1">Faculty Experts</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 blur-3xl opacity-30 rounded-full"></div>

          <div className="relative bg-white/10 border border-white/10 backdrop-blur-xl p-4 rounded-[40px] shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1"
              alt="University"
              className="rounded-[30px] object-cover h-[650px] w-full"
            />
          </div>
        </div>
      </div>
    </section>
  
}