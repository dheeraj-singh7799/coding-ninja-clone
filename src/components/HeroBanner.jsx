export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white">
      
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-orange-500 opacity-10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-red-600 opacity-10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-orange-500 opacity-5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 px-6 py-20 max-w-6xl mx-auto text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full mb-6">
          ⚡ Ready to 10X your career!
        </div>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Give your career an{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
            unfair AI advantage
          </span>
        </h1>

        <p className="text-lg text-gray-300 mb-8">
          The right AI tools integrated into your workflow can transform your productivity and career growth.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4 mb-10">
          <button className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-3 rounded text-white font-semibold">
            Explore Courses →
          </button>
          <button className="border border-gray-400 px-6 py-3 rounded text-white">
            Book Free Webinar
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-300">
          {["✅ 1M+ Learners", "🏆 IIT Certified", "💼 Placement Support"].map((badge, index) => (
            <span key={index}>{badge}</span>
          ))}
        </div>

      </div>
    </section>
  );
}