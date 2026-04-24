import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 bg-slate-900 text-white p-4 shadow-lg z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">

        {/* Your Name/Logo */}
        <div className="text-2xl font-bold text-blue-400">
          Darshika Kalpiwar
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          <a href="#about" className="hover:text-blue-400 transition">About</a>
          <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
          <a href="#blog" className="hover:text-blue-400 transition">Blog</a>
          <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          <button className="bg-blue-500 px-6 py-2 rounded-lg hover:bg-blue-600 transition font-semibold">
            Let's Talk
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1"
        >
          <div className="w-6 h-1 bg-white rounded"></div>
          <div className="w-6 h-1 bg-white rounded"></div>
          <div className="w-6 h-1 bg-white rounded"></div>
        </button>
      </div>

      {/* Mobile Menu (shows when hamburger clicked) */}
      {menuOpen && (
        <div className="md:hidden mt-4 pb-4 flex flex-col gap-4 px-4">
          <a href="#about" className="hover:text-blue-400">About</a>
          <a href="#projects" className="hover:text-blue-400">Projects</a>
          <a href="#blog" className="hover:text-blue-400">Blog</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
        </div>
      )}
    </nav>
  );
}