"use client";

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from "framer-motion";

export default function TwoVideos() {
  const customerVideoRef = useRef(null);
  const merchantVideoRef = useRef(null);

  // Keep track of active mobile touch play state
  const [activeVideo, setActiveVideo] = useState(null);

  const handlePlay = (videoRef, side) => {
    if (videoRef.current) {
      setActiveVideo(side);
      videoRef.current.play().catch((err) => console.log("Playback blocked:", err));
    }
  };

  const handlePause = (videoRef) => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleMobileTouch = (videoRef, side) => {
    if (activeVideo === side) {
      handlePause(videoRef);
      setActiveVideo(null);
    } else {
      handlePause(customerVideoRef);
      handlePause(merchantVideoRef);
      handlePlay(videoRef, side);
    }
  };

  return (
    <div className="relative w-full h-[100dvh] max-h-[100dvh] flex flex-col md:flex-row overflow-hidden bg-black select-none antialiased touch-none">

      {/* Brand Logo - Top Center Floating Layer */}
      <div className="absolute top-4 md:top-10 left-1/2 -translate-x-1/2 z-40 text-center text-xl lg:text-7xl tracking-[0.25em] font-black w-full pointer-events-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] text-white/90">
        <h1>ZUGET</h1>
      </div>

      {/* Customer Side */}
      <div
        onMouseEnter={() => handlePlay(customerVideoRef, 'customer')}
        onMouseLeave={() => { handlePause(customerVideoRef); setActiveVideo(null); }}
        onTouchStart={(e) => {
          e.stopPropagation();
          handleMobileTouch(customerVideoRef, 'customer');
        }}
        className="relative w-full h-1/2 md:h-full md:w-1/2 group overflow-hidden block cursor-pointer border-b border-white/10 md:border-b-0 md:border-r touch-none"
      >
        <Link href="/customer" className="w-full h-full block">

          <video
            ref={customerVideoRef}
            src="/mp4/Shop.mp4"
            loop
            muted
            autoPlay // <-- ADD THIS
            playsInline
            preload="metadata" // <-- CHANGE THIS FROM "auto"
            style={{ willChange: 'transform' }}
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ease-out scale-100 group-hover:scale-105 ${activeVideo === 'customer' ? 'scale-105' : ''
              }`}
          />

          {/* Overlay System for Optimal Contrast */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60 group-hover:from-black/95 group-hover:via-black/50 group-hover:to-black/70 transition-all duration-700 z-10 ${activeVideo === 'customer' ? 'from-black/95 via-black/50 to-black/70' : ''
            }`} />

          {/* Interactive Content Container */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center p-6 pt-12 md:p-8 select-none">
            <h2 className={`text-white text-2xl sm:text-3xl md:text-7xl font-black uppercase tracking-widest mb-1 md:mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-[1.02] ${activeVideo === 'customer' ? 'scale-[1.02]' : ''
              }`}>
              Customer
            </h2>
            <p className="text-zinc-300/90 text-[10px] md:text-xl font-medium tracking-[0.2em] uppercase mb-4 md:mb-8 max-w-xs md:max-w-md drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
              Curated Fast Fashion
            </p>

            {/* Mobile-optimized Button UI */}
            <span className={`px-5 py-2 md:px-8 md:py-3.5 border border-white/80 text-white font-bold uppercase tracking-[0.2em] text-[10px] md:text-sm transition-all duration-300 transform rounded-none backdrop-blur-sm group-hover:bg-white group-hover:text-black group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] md:border-2 md:bg-transparent md:shadow-none ${activeVideo === 'customer' ? '!bg-white !text-black scale-105 shadow-[0_0_25px_rgba(255,255,255,0.35)] !border-white' : ''
              }`}>
              Shop Now
            </span>

            {/* Mobile Interaction Hint */}
            <span className="mt-3 text-[9px] tracking-[0.25em] uppercase text-zinc-400/80 font-semibold md:hidden transition-all duration-300">
              {activeVideo === 'customer' ? 'Tap again to Enter' : 'Tap to View'}
            </span>
          </div>
        </Link>
      </div>

      {/* Merchant Side */}
      <div
        onMouseEnter={() => handlePlay(merchantVideoRef, 'merchant')}
        onMouseLeave={() => { handlePause(merchantVideoRef); setActiveVideo(null); }}
        onTouchStart={(e) => {
          e.stopPropagation();
          handleMobileTouch(merchantVideoRef, 'merchant');
        }}
        className="relative w-full h-1/2 md:h-full md:w-1/2 group overflow-hidden block cursor-pointer touch-none"
      >
        <Link href="/merchant" className="w-full h-full block">
          {/* <video
            ref={merchantVideoRef}
            src="/mp4/Sell.mp4"
            loop
            muted
            playsInline
            preload="auto"
            style={{ willChange: 'transform' }}
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ease-out scale-100 group-hover:scale-105 ${activeVideo === 'merchant' ? 'scale-105' : ''
              }`}
          /> */}
          <video
            ref={merchantVideoRef}
            src="/mp4/Sell.mp4"
            loop
            muted
            autoPlay // <-- ADD THIS
            playsInline
            preload="metadata" // <-- CHANGE THIS FROM "auto"
            style={{ willChange: 'transform' }}
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ease-out scale-100 group-hover:scale-105 ${activeVideo === 'merchant' ? 'scale-105' : ''
              }`}
          />

          {/* Overlay System for Optimal Contrast */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60 group-hover:from-black/90 group-hover:via-black/50 group-hover:to-black/70 transition-all duration-700 z-10 ${activeVideo === 'merchant' ? 'from-black/90 via-black/50 to-black/70' : ''
            }`} />

          {/* Interactive Content Container */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center p-6 pt-12 md:p-8 select-none">
            <h2 className={`text-white text-2xl sm:text-3xl md:text-7xl font-black uppercase tracking-widest mb-1 md:mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-[1.02] ${activeVideo === 'merchant' ? 'scale-[1.02]' : ''
              }`}>
              Merchant
            </h2>
            <p className="text-zinc-300/90 text-[10px] md:text-xl font-medium tracking-[0.2em] uppercase mb-4 md:mb-8 max-w-xs md:max-w-md drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
              Scale Your Brand
            </p>

            {/* Mobile-optimized Button UI */}
            <span className={`px-5 py-2 md:px-8 md:py-3.5 border border-white/80 text-white font-bold uppercase tracking-[0.2em] text-[10px] md:text-sm transition-all duration-300 transform rounded-none backdrop-blur-sm group-hover:bg-white group-hover:text-black group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] md:border-2 md:bg-transparent md:shadow-none ${activeVideo === 'merchant' ? '!bg-white !text-black scale-105 shadow-[0_0_25px_rgba(255,255,255,0.35)] !border-white' : ''
              }`}>
              Start Selling
            </span>

            <span className="mt-3 text-[9px] tracking-[0.25em] uppercase text-zinc-400/80 font-semibold md:hidden transition-all duration-300">
              {activeVideo === 'merchant' ? 'Tap again to Enter' : 'Tap to View'}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}