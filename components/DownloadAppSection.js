"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CustomerApp } from './CustomerApp';

export default function DownloadAppSection() {
  const handleAppRedirect = () => {
    if (typeof CustomerApp === "function") CustomerApp();
  };

  return (
    <section className="relative w-full bg-slate-50 py-16 md:py-28 px-6 sm:px-12 md:px-16 lg:px-24 xl:px-32 overflow-hidden flex items-center justify-center">
      
      {/* Elegant Radial Glow Backdrop */}
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#793FDF]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl w-full flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12 relative z-10">

        {/* --- LEFT COLUMN: CONTENT & BUTTONS --- */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left max-w-2xl lg:max-w-xl w-full">
          
          {/* Elegant Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <span className="text-[#793FDF] text-xs font-bold tracking-[0.2em] uppercase bg-[#793FDF]/8 px-4 py-2 rounded-full border border-[#793FDF]/15 shadow-sm backdrop-blur-sm">
              Get The Zuget App
            </span>
          </motion.div>

          {/* Premium Editorial Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.1] md:leading-[1.15]"
          >
            City&apos;s best fashion, <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#793FDF] to-[#592cb4]">
              Delivered in 30 mins.
            </span>
          </motion.h1>

          {/* Styled Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg my-6 md:my-8 max-w-md md:max-w-lg leading-relaxed font-normal"
          >
            Shop from 200+ local boutiques. Try it on at home, get instant returns, and explore daily drops all from your pocket.
          </motion.p>

          {/* App Store Buttons Stack */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto min-w-[320px] sm:min-w-0"
          >
            {/* App Store Button */}
            <button
              onClick={handleAppRedirect}
              aria-label="Download on the App Store"
              className="bg-slate-950 text-white min-w-[170px] sm:w-44 h-[56px] rounded-xl flex items-center justify-start px-4 gap-3 hover:bg-slate-900 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-md hover:shadow-xl group"
            >
              <svg viewBox="0 0 384 512" className="w-6 h-6 shrink-0 fill-current text-white group-hover:text-[#793FDF] transition-colors duration-200" aria-hidden="true">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
              </svg>
              <div className="text-left flex flex-col justify-center select-none">
                <span className="text-[9px] uppercase tracking-wider leading-none text-slate-400 font-semibold">
                  Download on
                </span>
                <span className="text-[15px] font-bold leading-tight mt-0.5">
                  App Store
                </span>
              </div>
            </button>

            {/* Google Play Button */}
            <button
              onClick={handleAppRedirect}
              aria-label="Get it on Google Play"
              className="bg-slate-950 text-white min-w-[170px] sm:w-44 h-[56px] rounded-xl flex items-center justify-start px-4 gap-3 hover:bg-slate-900 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-md hover:shadow-xl group"
            >
              <svg viewBox="0 0 512 512" className="w-5 h-5 shrink-0 mx-0.5 fill-current text-white group-hover:text-[#793FDF] transition-colors duration-200" aria-hidden="true">
                <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
              </svg>
              <div className="text-left flex flex-col justify-center select-none">
                <span className="text-[9px] uppercase tracking-wider leading-none text-slate-400 font-semibold">
                  GET IT ON
                </span>
                <span className="text-[15px] font-bold leading-tight mt-0.5">
                  Google Play
                </span>
              </div>
            </button>
          </motion.div>
        </div>

        {/* --- RIGHT COLUMN: IMAGE SHOWCASE (ELEVATED VISUAL LAYER) --- */}
        <div className="flex-1 w-full flex justify-center lg:justify-end mt-12 lg:mt-0">
          <div className="relative w-[300px] sm:w-[380px] md:w-[440px] h-[440px] sm:h-[500px] md:h-[560px]">

            {/* Background Decorative Frame (The showroom panel) */}
            <motion.div 
              initial={{ opacity: 0, x: -30, rotate: -2 }}
              whileInView={{ opacity: 1, x: 0, rotate: -4 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute left-0 top-12 w-[200px] sm:w-[240px] md:w-[280px] h-[320px] sm:h-[380px] md:h-[440px] rounded-[32px] overflow-hidden shadow-xl border-4 border-white"
            >
              <Image
                src="/bg-app.png"
                alt="Zuget Showroom Panel"
                fill
                sizes="(max-width: 768px) 240px, 280px"
                className="object-cover brightness-[0.98]"
                priority
              />
            </motion.div>

            {/* Foreground Mobile App Mockup Frame (Floating subtly) */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              animate={{ y: [0, -12, 0] }}
              style={{ originX: 0.5, originY: 0.5 }}
              // Continuous smooth float loop configuration
              className="absolute right-0 top-0 w-[190px] sm:w-[235px] md:w-[270px] h-[420px] sm:h-[480px] md:h-[540px] z-10 drop-shadow-[0_25px_40px_rgba(121,63,223,0.22)]"
            >
              <Image
                src="/9022843.png"
                alt="Zuget App Smartphone Mockup"
                fill
                sizes="(max-width: 768px) 235px, 270px"
                className="object-contain"
                priority
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}