import { COMPANIES } from '../data/constants';

export default function PlacementSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-950 to-gray-900 text-white" id="placement">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-10">
          Our Learners Work At
        </h2>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {COMPANIES.map((company, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-xl px-3 py-4 text-center hover:border-orange-500/30 transition"
            >
              <span className="text-sm font-bold text-gray-300">
                {company}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">
            Ready to land your dream job?
          </h3>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-orange-500 px-6 py-3 rounded font-semibold">
              Start Your Journey →
            </button>
            <button className="border border-white px-6 py-3 rounded">
              Talk to an Expert
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}