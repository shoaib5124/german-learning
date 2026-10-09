"use client"
import { useState, useEffect } from "react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Detect scroll to enhance shadow (3D depth effect)
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-bg border-b border-[#E5E5E0] transition-shadow duration-200 ${
        isScrolled ? "shadow-[0_4px_10px_rgba(0,0,0,0.08)]" : "shadow-[0_2px_6px_rgba(0,0,0,0.06)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">

          {/* LEFT: Logo */}
          <a
            href="/"
            className=" md:text-3xl font-bold text-[#742F14] tracking-tight"
          >
            Daily Deutsch
          </a>

          {/* RIGHT: Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="/master-a1"
              className="text-[15px] md:text-base font-medium text-[#2B2B2B] hover:text-[#742F14] transition-colors duration-200 relative group"
            >
              Master A1
              {/* Active underline (shown when active) */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#742F14] transition-all duration-200 group-hover:w-full" />
            </a>
          </nav>

          {/* RIGHT: Mobile Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px]"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-[2px] bg-[#2B2B2B] transition-transform duration-200 ${
                isMobileMenuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-[#2B2B2B] transition-opacity duration-200 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-[#2B2B2B] transition-transform duration-200 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#F5F5F0] border-t border-[#E5E5E0] px-4 py-4">
          <a
            href="/master-a1"
            className="block text-base font-medium text-[#2B2B2B] hover:text-[#742F14] transition-colors duration-200 py-2"
          >
            Master A1
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;