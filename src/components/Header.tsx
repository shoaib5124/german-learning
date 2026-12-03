
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b border-[#E9DCCB] bg-[#FFF9F1]/95 backdrop-blur-md transition-shadow duration-200 ${
        isScrolled
          ? "shadow-[0_4px_15px_rgba(25,29,32,0.09)]"
          : "shadow-[0_2px_8px_rgba(25,29,32,0.04)]"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-[76px]">

          {/* Logo - Desktop and Mobile */}
          <Link
            href="/"
            aria-label="Daily Deutsch Home"
            className="relative block h-12 w-[125px] shrink-0 sm:h-12 sm:w-[145px] md:h-17 md:w-[190px]"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Image
              src="/images/daily-deutsch-logo.png"
              alt="Daily Deutsch"
              fill
              priority
              sizes="(max-width: 640px) 125px, 155px"
              className="object-contain object-left"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              href="/master-a1"
              className="group relative text-[15px] font-semibold text-[#191D20] transition-colors duration-200 hover:text-[#D92724]"
            >
              Master A1

              <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-[#D92724] transition-all duration-200 group-hover:w-full" />
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-lg transition-colors hover:bg-[#D92724]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92724] md:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            <span
              className={`block h-[2px] w-6 bg-[#191D20] transition-transform duration-200 ${
                isMobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />

            <span
              className={`block h-[2px] w-6 bg-[#191D20] transition-opacity duration-200 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            />

            <span
              className={`block h-[2px] w-6 bg-[#191D20] transition-transform duration-200 ${
                isMobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="border-t border-[#E9DCCB] bg-[#FFF9F1] px-4 py-4 shadow-md md:hidden">
          <Link
            href="/master-a1"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block rounded-lg px-3 py-3 text-base font-semibold text-[#191D20] transition-colors hover:bg-white hover:text-[#D92724]"
          >
            Master A1
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
