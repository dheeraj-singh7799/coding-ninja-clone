import { useState } from 'react';
import { NAV_LINKS } from '../data/constants';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="flex items-center justify-between px-6 py-4">
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold rounded">
            CN
          </div>
          <span className="font-bold text-lg">
            Coding<span className="text-orange-500">Ninjas</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="text-gray-700 hover:text-orange-500">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-gray-700">Login</button>
          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded">
            Sign Up Free
          </button>
        </div>

        <button className="md:hidden flex flex-col gap-1" onClick={() => setMenuOpen(!menuOpen)}>
          <div className="w-5 h-0.5 bg-gray-700" />
          <div className="w-5 h-0.5 bg-gray-700" />
          <div className="w-5 h-0.5 bg-gray-700" />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="text-gray-700">
              {link.label}
            </a>
          ))}
          <button className="text-left">Login</button>
          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded">
            Sign Up Free
          </button>
        </div>
      )}
    </nav>
  );
}