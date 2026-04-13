import { STATS } from '../data/constants';

export default function StatsSection() {
  return (
    <section className="py-14 bg-gradient-to-r from-orange-500 to-red-500">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
        {STATS.map((stat) => (
          <div key={stat.label} className="group">
            <div className="text-4xl font-black group-hover:scale-110 transform transition-transform">
              {stat.number}
            </div>
            <div className="text-sm text-orange-100 font-semibold uppercase tracking-wide">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}