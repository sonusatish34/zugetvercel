"use client";

import React, { useState } from "react";
import Link from "next/link";

const MerchantNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Sell On Zuget", href: "/sell" },
    { label: "Success Stories", href: "/stories" },
    { label: "Services", href: "/services" },
    { label: "FAQs", href: "/faqs" },
  ];

  return (
    <nav className="w-full bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Brand Layer */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="group flex items-center gap-2">
              {/* Dynamic stylized custom Z-vector/logo container */}
              
              <span className="text-2xl font-black tracking-wi text-[#793FDF] transition-colors duration-300">
                Zuget
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-x-8">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="text-[15px] font-medium text-slate-600 hover:text-[#793FDF] relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#793FDF] after:transition-all after:duration-300 hover:after:w-full transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth CTA Layer */}
          <div className="hidden md:flex items-center gap-x-4">
            <Link
              href="/register"
              className="px-6 py-2.5 rounded-xl bg-[#793FDF] hover:bg-[#612ec4] text-white font-semibold text-sm shadow-md shadow-purple-100 hover:shadow-lg hover:shadow-purple-200 hover:-translate-y-0.5 transition-all duration-200 text-center"
            >
              REGISTER
            </Link>
            <Link
              href="/login"
              className="px-6 py-2.5 rounded-xl border-2 border-[#793FDF] text-[#793FDF] font-semibold text-sm hover:bg-purple-50 transition-all duration-200 text-center"
            >
              LOGIN
            </Link>
          </div>

          {/* Mobile Interaction Trigger (Hamburger menu with custom structural transitions) */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-600 hover:text-[#793FDF] hover:bg-purple-50 focus:outline-none transition-colors duration-200"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <div className="w-6 h-5 relative flex flex-col justify-between">
                {/* Top Line */}
                <span
                  className={`w-full h-[2.5px] bg-current rounded-full transition-all duration-300 transform origin-left ${
                    isOpen ? "rotate-45 translate-x-[3px] -translate-y-[1px]" : ""
                  }`}
                />
                {/* Middle Line */}
                <span
                  className={`w-full h-[2.5px] bg-current rounded-full transition-all duration-200 ${
                    isOpen ? "opacity-0 scale-0" : "opacity-100"
                  }`}
                />
                {/* Bottom Line */}
                <span
                  className={`w-full h-[2.5px] bg-current rounded-full transition-all duration-300 transform origin-left ${
                    isOpen ? "-rotate-45 translate-x-[3px] translate-y-[1px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown Panel */}
      <div
        className={`md:hidden absolute w-full left-0 bg-white border-b border-slate-100 transition-all duration-300 ease-in-out shadow-xl overflow-hidden ${
          isOpen ? "max-h-[450px] opacity-100 visibility-visible" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 pt-4 pb-6 space-y-3 sm:px-6">
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-purple-50 hover:text-[#793FDF] transition-all duration-150"
            >
              {link.label}
            </Link>
          ))}
          
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-y-3 px-4">
            <Link
              href="/register"
              onClick={() => setIsOpen(false)}
              className="w-full px-4 py-3 rounded-xl bg-[#793FDF] text-white font-bold text-center text-sm shadow-md"
            >
              REGISTER
            </Link>
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="w-full px-4 py-3 rounded-xl border-2 border-[#793FDF] text-[#793FDF] font-bold text-center text-sm"
            >
              LOGIN
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default MerchantNavbar;