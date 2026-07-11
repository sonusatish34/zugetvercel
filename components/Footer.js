"use client";
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPinterestP,
} from "react-icons/fa";

import {
  SiVisa,
  SiMastercard,
  SiAmericanexpress,
  SiPaypal,
  SiApplepay,
  SiGooglepay,
} from "react-icons/si";

import {
  MdEmail,
  MdLocalShipping,
  MdOutlineVerifiedUser,
  MdSecurity,
} from "react-icons/md";

export default function Footer() {
  return (
    <footer className="w-full bg-white text-[#18181B] antialiased border-t border-zinc-200/60">


      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16">

          {/* Brand Presentation & Newsletter */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 lg:space-y-0">
            <div>
              <Link href="/" className="inline-block">
                <h2 className="text-3xl font-bold text-[#793FDF] hover:opacity-70 transition-opacity">
                  Zuget
                </h2>
              </Link>
              <p className="text-zinc-600 text-sm leading-relaxed max-w-sm mt-4 font-light">
                Curating premium lifestyle collections for Men, Women, and Kids. Redefining modern wardrobes with timeless aesthetics.
              </p>
            </div>
            {/* <Image src={'/delivery-boy.webp'} height={500} wo/> */}
            <div className="flex justify-start gap-3 mt-12 pt-6 border-t border-zinc-200/60">
              {[
                { Icon: FaInstagram, label: "Instagram" },
                { Icon: FaFacebookF, label: "Facebook" },
                { Icon: FaTwitter, label: "Twitter" },
                { Icon: FaYoutube, label: "YouTube" },
                { Icon: FaPinterestP, label: "Pinterest" },
              ].map(({ Icon, label }, index) => (
                <Link
                  href="/"
                  key={index}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-zinc-100 text-zinc-600 flex justify-center items-center hover:bg-zinc-900 hover:text-white transition-all duration-300 shadow-sm"
                >
                  <Icon size={14} />
                </Link>
              ))}
            </div>
            {/* Newsletter Subscription */}
            {/* <div className="max-w-sm pt-4">
              <h3 className="text-xs font-bold tracking-widest text-zinc-900 uppercase mb-2">
                Newsletter
              </h3>
              <p className="text-zinc-500 text-xs mb-4 font-light">
                Subscribe for priority collection previews and updates.
              </p>
              <div className="relative flex items-center border-b border-zinc-300 focus-within:border-zinc-900 transition-colors duration-300 pb-2">
                <MdEmail className="text-zinc-400 mr-3 text-lg" />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full bg-transparent text-sm text-zinc-900 placeholder-zinc-400 outline-none pr-16 font-light"
                />
                <button className="absolute right-0 text-xs font-semibold uppercase tracking-widest text-zinc-900 hover:text-zinc-500 transition-colors duration-200">
                  Submit
                </button>
              </div>
            </div> */}
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-4">
            {/* Shop Column */}
            <div>
              <h3 className="text-xs font-bold tracking-widest text-zinc-900 uppercase mb-6">
                Shop
              </h3>
              <ul className="space-y-3.5 text-sm font-light">
                {["Men", "Women", "Girl", "Boy", "Unisex"].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/customer/products?gender=${item}`}
                      className="text-zinc-600 hover:text-zinc-900 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-zinc-900 hover:after:w-full after:transition-all after:duration-300 pb-0.5"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Column */}
            <div>
              <h3 className="text-xs font-bold tracking-widest text-zinc-900 uppercase mb-6">
                Assistance
              </h3>
              <ul className="space-y-3.5 text-sm font-light">
                {["About Us", "Contact Us", "Privacy Policy", "FAQs",].map((item) => (
                  <li key={item}>
                    <Link
                      href={`${item =='FAQs'?' ':item.replace(" ", "-").toLowerCase() }`}
                      className="text-zinc-600 hover:text-zinc-900 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-zinc-900 hover:after:w-full after:transition-all after:duration-300 pb-0.5"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-bold tracking-widest text-zinc-900 uppercase mb-6">
                The Brand
              </h3>
              <ul className="space-y-3.5 text-sm font-light">
                
                <li>
                  <Link
                    href="/about-us"
                    className="text-zinc-600 hover:text-zinc-900 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-zinc-900 hover:after:w-full after:transition-all after:duration-300 pb-0.5"
                  >
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-zinc-600 hover:text-zinc-900 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-zinc-900 hover:after:w-full after:transition-all after:duration-300 pb-0.5"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shops"
                    className="text-zinc-600 hover:text-zinc-900 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-zinc-900 hover:after:w-full after:transition-all after:duration-300 pb-0.5"
                  >
                    Stores
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-zinc-600 hover:text-zinc-900 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-zinc-900 hover:after:w-full after:transition-all after:duration-300 pb-0.5"
                  >
                    Terms of use
                  </Link>
                </li>
              </ul>
            </div>
          </div>

        </div>

        <div className="border-t border-zinc-200/60 mt-8 pt-8 flex flex-col sm:flex-row gap-6 justify-between items-center text-xs">
          <div className="text-zinc-500 font-light tracking-wide text-center sm:text-left order-2 sm:order-1">
            <p>© {new Date().getFullYear()} ZUGET. All Rights Reserved.</p>
            <div className="flex justify-center sm:justify-start gap-4 mt-2">
              <Link href="/privay-policy" className="hover:text-zinc-900 transition-colors">Privacy Policy</Link>
              <span className="text-zinc-300">•</span>
              <Link href="/" className="hover:text-zinc-900 transition-colors">Terms of Service</Link>
            </div>
          </div>

          {/* Secure Payment System Badges */}
          <div className="flex flex-col items-center sm:items-end order-1 sm:order-2 gap-2">
            <span className="text-[10px] tracking-widest text-zinc-400 uppercase font-semibold">Secure Gateways</span>
            <div className="flex gap-4 text-2xl text-zinc-400">
              <SiVisa className="hover:text-[#1A1F71] transition-colors duration-200" title="Visa" />
              <SiMastercard className="hover:text-[#EB001B] transition-colors duration-200" title="Mastercard" />
              <SiAmericanexpress className="hover:text-[#016FD0] transition-colors duration-200" title="American Express" />
              <SiPaypal className="hover:text-[#003087] transition-colors duration-200" title="PayPal" />
              <SiGooglepay className="hover:text-[#4285F4] transition-colors duration-200" title="Google Pay" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}