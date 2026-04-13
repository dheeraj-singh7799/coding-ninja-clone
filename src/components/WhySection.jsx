export default function WhySection() {
  const features = [
    { icon: "🎯", title: "Job-Ready Curriculum", desc: "Learn industry-relevant skills", color: "bg-orange-50 border-orange-200" },
    { icon: "🤖", title: "AI-First Learning", desc: "Integrate AI tools into your workflow", color: "bg-blue-50 border-blue-200" },
    { icon: "🏛️", title: "IIT Certification", desc: "Get certified by top institutes", color: "bg-purple-50 border-purple-200" },
    { icon: "💼", title: "Placement Guarantee", desc: "Career support with placement assistance", color: "bg-green-50 border-green-200" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose Us
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl border ${item.color} hover:-translate-y-1 hover:shadow-lg transition`}
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-600 text-sm mt-2">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}