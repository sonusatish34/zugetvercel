"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CustomerApp } from './CustomerApp';

export default function DownloadAppSection() {
  // Performance-optimized Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.4, ease: "easeOut" } 
    }
  };

  return (
    <section className="relative w-full bg-slate-50 py-10 px-5 md:px-12 lg:px-24 overflow-hidden raw-gpu">
      
      {/* Trendy Light Background Elements */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none z-0" 
        style={{ 
          backgroundImage: 'radial-gradient(#000000 1.5px, transparent 1.5px)', 
          backgroundSize: '24px 24px' 
        }} 
      />
      
      {/* Soft Ambient Glows */}
      <div className="absolute top-0 right-0 w-[60vw] h-[60vh] bg-[#793FDF]/5 blur-[80px] rounded-full pointer-events-none z-0 will-change-transform" />
      <div className="absolute bottom-10 left-10 w-[40vw] h-[40vh] bg-rose-400/5 blur-[80px] rounded-full pointer-events-none z-0 will-change-transform" />
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-2 lg:gap-10 relative z-10">
        
        {/* --- LEFT COLUMN: CONTENT & BUTTONS --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left w-full"
        >
          <motion.div variants={itemVariants} className="mb-5">
            <span className="text-[#793FDF] text-xs font-black tracking-[0.2em] uppercase bg-[#793FDF]/10 px-4 py-2 rounded-full border border-[#793FDF]/20">
              Get The Zuget App
            </span>
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 leading-[1.15] tracking-tight">
            City's best fashion,<br />
            <span className="text-[#793FDF] drop-shadow-sm">delivered in 30 mins.</span>
          </motion.h2>

          <motion.p variants={itemVariants} className="text-slate-600 text-base md:text-lg mb-10 max-w-md leading-relaxed font-medium">
            Shop from 200+ local boutiques. Try it on at home, get instant returns, and explore daily drops all from your pocket.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6">
            
            {/* Store Badges */}
            <div className="flex lg:flex-row flex-col gap-3.5">
              {/* App Store Button */}
              <button onClick={CustomerApp} className="bg-slate-900 text-white w-48 h-[52px] rounded-xl flex items-center justify-center gap-3 hover:bg-[#793FDF] hover:-translate-y-0.5 transition-all duration-200 shadow-md group">
                <svg viewBox="0 0 384 512" className="w-6 h-6 fill-current transition-transform group-hover:scale-105">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
                </svg>
                <div className="text-left flex flex-col justify-center">
                  <span className="text-[10px] leading-none text-slate-300 font-medium">Download on the</span>
                  <span className="text-[15px] font-bold leading-tight mt-0.5">App Store</span>
                </div>
              </button>

              {/* Google Play Button */}
              <button onClick={CustomerApp} className="bg-slate-900 text-white w-48 h-[52px] rounded-xl flex items-center justify-center gap-3 hover:bg-[#793FDF] hover:-translate-y-0.5 transition-all duration-200 shadow-md group">
                <svg viewBox="0 0 512 512" className="w-5 h-5 fill-current transition-transform group-hover:scale-105">
                  <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
                </svg>
                <div className="text-left flex flex-col justify-center">
                  <span className="text-[10px] leading-none text-slate-300 font-medium">GET IT ON</span>
                  <span className="text-[15px] font-bold leading-tight mt-0.5">Google Play</span>
                </div>
              </button>
            </div>
            
          </motion.div>
        </motion.div>

        {/* --- RIGHT COLUMN: REFINED SHAPE BACKDROP SHOWCASE --- */}
        <div className="flex-1 w-full flex justify-center lg:justify-end mt-16 lg:mt-0 perspective-1000">
          
          {/* SAFE CONTAINER */}
          <div className="relative w-[340px] md:w-[400px] lg:w-[450px] h-[480px] md:h-[550px]">
            
            {/* Exactly Replicating the Car's Squircle Background Panel */}
            <motion.div 
              animate={{ transform: ["translateY(0px) rotate(-3deg)", "translateY(-6px) rotate(-3deg)", "translateY(0px) rotate(-3deg)"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-2 top-14 w-[250px] md:w-[290px] h-[360px] md:h-[420px] rounded-[4.5rem] overflow-hidden z-0 shadow-xl bg-[#4C3565] will-change-transform flex items-center justify-center"
              style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
            >
              {/* Exact Thick Yellow Arc Styling */}
              <div 
                className="absolute w-56 h-56 border-[32px] border-t-[#F1C40F] border-l-[#F1C40F] border-r-transparent border-b-transparent rounded-full top-6 left-6"
              />
              
              {/* Subtle Ambient Vignette Shader */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/5 via-transparent to-black/15 pointer-events-none" />
            </motion.div>

            {/* Front Main App Mockup Image */}
            <motion.div 
              animate={{ transform: ["translateY(0px)", "translateY(8px)", "translateY(0px)"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
              className="absolute right-0 top-0 w-[240px] md:w-[280px] h-auto z-10 will-change-transform"
              style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
            >
              <img 
                src="/9022843.png" 
                alt="Zuget App View" 
                className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.18)]"
              />
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}