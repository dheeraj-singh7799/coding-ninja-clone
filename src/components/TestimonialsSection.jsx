import { TESTIMONIALS } from '../data/constants';

export default function TestimonialsSection() {
  return (
    <section className="py-16 bg-white" id="community">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-10">
          Stories of <span className="text-orange-500">Success</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="bg-white border rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition"
            >
              <div className="flex text-orange-500 mb-3">
                {Array(5).fill("★").map((star, index) => (
                  <span key={index}>{star}</span>
                ))}
              </div>

              <p className="text-gray-600 text-sm mb-4">
                {t.text}
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-gray-200 rounded-full font-bold">
                  {t.avatar ? (
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full" />
                  ) : (
                    t.name[0]
                  )}
                </div>

                <div>
                  <h4 className="font-semibold text-sm">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>

              <div className="mt-3 text-xs text-gray-500">
                {t.company}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}