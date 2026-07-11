"use client";

import { useState } from "react";
import Link from "next/link";

export default function HeadNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact-us" },
    { label: "About", href: "/about-us" },
    { label: "Stores", href: "/shops" },
  ];

  return (
    <div className="w-full sticky top-0 z-50 antialiased ">
      {/* Main Navbar Header */}
      <nav className="w-full bg-white text-[#18181B] border-b border-zinc-100 relative z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Brand/Logo */}
          <Link href="/">
            <h1 className="text-xl font-bold tracking-[0.3em] text-zinc-900 hover:opacity-70 transition-opacity">
              ZUGET
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-medium">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-zinc-500 hover:text-zinc-900 transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-zinc-900 hover:after:w-full after:transition-all after:duration-300 pb-0.5"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Premium Minimal Mobile Menu Trigger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="md:hidden flex flex-col justify-center items-center w-6 h-6 gap-[5px] focus:outline-none group"
          >
            <span
              className={`h-[1px] w-5 bg-zinc-900 transition-all duration-300 ease-in-out ${
                isOpen ? "rotate-45 translate-y-[6px]" : ""
              }`}
            />
            <span
              className={`h-[1px] w-5 bg-zinc-900 transition-all duration-200 ease-in-out ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-[1px] w-5 bg-zinc-900 transition-all duration-300 ease-in-out ${
                isOpen ? "-rotate-45 -translate-y-[6px]" : ""
              }`}
            />
          </button>

        </div>
      </nav>

      {/* Mobile Drawer (Drops down below the navbar line) */}
      <div
        className={`absolute top-16 left-0 w-full bg-white shadow-xl border-b border-zinc-100 transition-all duration-300 ease-out z-40 md:hidden ${
          isOpen ? "translate-y-0 opacity-100 pointer-events-auto" : "-translate-y-4 opacity-0 pointer-events-none"
        }`}
      >
        <ul className="px-6 py-8 flex flex-col gap-5 text-xs uppercase tracking-[0.25em] font-medium text-zinc-800">
          {navLinks.map((link, idx) => (
            <li 
              key={link.label}
              className={`transition-all duration-300 delay-[${idx * 50}ms] ${
                isOpen ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
              }`}
            >
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-1 hover:text-zinc-950 transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Dim Background Overlay behind drawer when open */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/10 backdrop-blur-xs transition-opacity duration-300 md:hidden z-30"
        />
      )}
    </div>
  );
}