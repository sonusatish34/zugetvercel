"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { MerchantApp } from "./MerchantApp";

const STEPS = [
  {
    step: "01",
    title: "Register",
    headline: "Create your seller account",
    desc: "Fill in your shop details, upload your store logo, and complete onboarding requirements to get verified instantly.",
    bullets: ["Business name & address", "Bank account for payouts"],
    image: "/stepstosell/1.webp",
    accent: "#793FDF",
    bgClass: "from-violet-500/10 to-purple-500/5",
    borderClass: "border-violet-200/60",
    textClass: "text-violet-600",
  },
  {
    step: "02",
    title: "List Clothes",
    headline: "Upload your clothing catalogue",
    desc: "Add your products — dresses, kurtas, jackets, anything you sell. Set sizes, prices, and stock with our easy-to-use dashboard.",
    bullets: ["Product photos & descriptions", "Size & inventory setup"],
    image: "/stepstosell/2.webp",
    accent: "#C026D3",
    bgClass: "from-fuchsia-500/10 to-pink-500/5",
    borderClass: "border-fuchsia-200/60",
    textClass: "text-fuchsia-600",
  },
  {
    step: "03",
    title: "Earn Money",
    headline: "Get paid on time, every time",
    desc: "When a customer orders your clothes, you earn. Zuget processes secure payments directly to your account without delays.",
    bullets: ["Transparent payment cycle", "Auto settlement to bank"],
    image: "/stepstosell/3.webp",
    accent: "#0EA5E9",
    bgClass: "from-sky-500/10 to-blue-500/5",
    borderClass: "border-sky-200/60",
    textClass: "text-sky-600",
  },
  {
    step: "04",
    title: "Grow Store",
    headline: "Scale your clothing business",
    desc: "Get tailored support, promotional tools, and deep analytics to understand your customers and grow your store.",
    bullets: ["Seller analytics & insights", "Promotional campaigns"],
    image: "/stepstosell/4.webp",
    accent: "#10B981",
    bgClass: "from-emerald-500/10 to-teal-500/5",
    borderClass: "border-emerald-200/60",
    textClass: "text-emerald-600",
  },
];

export default function Collabrarors() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="w-full bg-[#FAF9F6] py-12 md:py-20 px-4 sm:px-6 antialiased  text-zinc-900 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-10 md:mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100/60 px-4 py-1.5 rounded-full inline-block mb-3">
            Partner With Us
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-zinc-900">
            Become a Seller on <span className="text-violet-600">Zuget</span>
          </h2>
          <p className="text-zinc-500 text-sm md:text-base mt-3 max-w-xl mx-auto font-normal">
            Launch your digital storefront in minutes. We take care of the heavy logistics so you can focus entirely on creating fashion.
          </p>
        </div>

        {/* Master Screen Container (Desktop: 1 Layout Screen Frame) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-zinc-100 rounded-3xl p-4 sm:p-6 md:p-8 shadow-xs">
          
          {/* Left Block: Step Selection Menu (Tabs on Desktop, Quick Pills on Mobile) */}
          <div className="lg:col-span-5 flex flex-row lg:flex-col gap-3 overflow-x-auto pb-3 lg:pb-0 scrollbar-none snap-x w-full">
            {STEPS.map((step, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={step.step}
                  onClick={() => setActiveTab(idx)}
                  onMouseEnter={() => setActiveTab(idx)}
                  className={`flex items-center gap-4 p-4 rounded-2xl border text-left transition-all duration-300 min-w-[180px] sm:min-w-[240px] lg:min-w-0 snap-center shrink-0 focus:outline-none w-full ${
                    isActive 
                      ? `bg-gradient-to-r ${step.bgClass} ${step.borderClass} shadow-xs` 
                      : "bg-zinc-50/50 border-transparent hover:bg-zinc-50"
                  }`}
                >
                  <span className={`text-sm font-bold w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                    isActive ? "bg-white shadow-xs " + step.textClass : "bg-zinc-200/60 text-zinc-500"
                  }`}>
                    {step.step}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900">{step.title}</h3>
                    <p className="text-xs text-zinc-400 hidden sm:block mt-0.5 font-normal">
                      {idx === 0 ? "Account setup" : idx === 1 ? "Cataloguing" : idx === 2 ? "Direct Payouts" : "Marketing Tools"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Block: Dynamic Presentation Content Frame */}
          <div className="lg:col-span-7 bg-zinc-50/50 border border-zinc-100 rounded-2xl p-6 sm:p-8 min-h-[400px] lg:min-h-[440px] flex flex-col justify-between relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center flex-grow"
              >
                {/* Content Copy */}
                <div className="md:col-span-7 space-y-4 order-2 md:order-1">
                  <span className={`text-[11px] font-bold uppercase tracking-widest ${STEPS[activeTab].textClass}`}>
                    Step {STEPS[activeTab].step} Detail
                  </span>
                  <h4 className="text-xl md:text-2xl font-extrabold tracking-tight text-zinc-900">
                    {STEPS[activeTab].headline}
                  </h4>
                  <p className="text-zinc-600 text-sm leading-relaxed font-normal">
                    {STEPS[activeTab].desc}
                  </p>
                  
                  {/* Bullet Highlights */}
                  <ul className="space-y-2.5 pt-2">
                    {STEPS[activeTab].bullets.map((bullet, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs font-medium text-zinc-700">
                        <span 
                          className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px]"
                          style={{ backgroundColor: STEPS[activeTab].accent }}
                        >
                          ✓
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Graphic Side */}
                <div className="md:col-span-5 flex justify-center order-1 md:order-2">
                  <div className="relative w-36 h-44 sm:w-44 sm:h-52 lg:w-48 lg:h-56 mix-blend-multiply drop-shadow-sm transition-transform duration-500 hover:scale-102">
                    <Image
                      src={STEPS[activeTab].image}
                      alt={STEPS[activeTab].title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 180px, 220px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Form Context Action Call */}
            <div className="border-t border-zinc-200/60 mt-6 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-center sm:text-left">
                <p className="text-xs font-bold text-zinc-900">Ready to take your store live?</p>
                <p className="text-[11px] text-zinc-400 font-normal">Zero listing cost upfront setup parameters.</p>
              </div>
              <button
                onClick={MerchantApp}
                className="w-full sm:w-auto bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest py-3 px-6 rounded-xl transition duration-200 active:scale-98 shrink-0"
              >
                Start Selling Now →
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}