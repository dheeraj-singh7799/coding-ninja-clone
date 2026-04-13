export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-4">

        <div>
          <span className="text-white font-bold text-lg">CodingNinjas</span>
          <p className="mt-2 text-sm">
            Empowering learners since 2016 with industry-ready skills.
          </p>
          <div className="flex gap-3 mt-4">
            {["𝕏", "in", "yt", "ig"].map((icon, i) => (
              <button key={i} className="bg-gray-800 p-2 rounded">
                {icon}
              </button>
            ))}
          </div>
        </div>

        <ul className="space-y-2">
          {[
            "Software Development",
            "Data Analytics",
            "AI/ML",
            "Web Development",
            "Cyber Security",
            "Cloud Computing",
          ].map((item, i) => (
            <li key={i}>
              <a href="#" className="hover:text-white text-sm">
                {item}
              </a>
            </li>
          ))}
        </ul>

        <ul className="space-y-2">
          {[
            "About Us",
            "Careers",
            "Blog",
            "Press",
            "Contact",
            "Partners",
          ].map((item, i) => (
            <li key={i}>
              <a href="#" className="hover:text-white text-sm">
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div>
          <ul className="space-y-2 mb-4">
            {[
              "Help Center",
              "Privacy Policy",
              "Terms of Service",
              "Refund Policy",
              "Support",
            ].map((item, i) => (
              <li key={i}>
                <a href="#" className="hover:text-white text-sm">
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3">
            <button className="bg-gray-800 px-4 py-2 rounded text-sm">
              🍎 Download on App Store
            </button>
            <button className="bg-gray-800 px-4 py-2 rounded text-sm">
              ▶️ Get on Google Play
            </button>
          </div>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-6 pt-8 mt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>© 2025 Coding Ninjas. All rights reserved.</p>
        <p>Built with ❤️ for learners</p>
      </div>
    </footer>
  );
}