import { TECH_LOGOS } from '../data/constants';

export default function TechScroller() {
  return (
    <section className="bg-gray-950 py-5 overflow-hidden border-y border-gray-800 relative">
      
      <p className="text-center text-gray-500 text-xs uppercase tracking-widest">
        AI Tools in Your Curriculum
      </p>

      <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-gray-950 to-transparent z-10" />
      <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-gray-950 to-transparent z-10" />

      <div className="flex gap-6 mt-4 whitespace-nowrap" style={{ animation: "marquee 20s linear infinite" }}>
        {[...TECH_LOGOS, ...TECH_LOGOS].map((tech, i) => (
          <div key={i} className="flex items-center gap-2 px-4 py-2 bg-gray-800/60 border border-gray-700 rounded-full text-white">
            <span>{tech.icon}</span>
            <span>{tech.name}</span>
          </div>
        ))}
      </div>

    </section>
  );
}