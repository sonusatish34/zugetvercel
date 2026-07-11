import React from 'react';

const Video30min = (props) => {
  return (
    <div className="relative w-full bg-white overflow-hidden py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      {/* Elegant Brand Ambient Background Glows */}
      <div className="pointer-events-none absolute -left-1/4 top-1/4 h-72 w-72 rounded-full bg-[#793FDF]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-1/4 bottom-1/4 h-80 w-80 rounded-full bg-indigo-500/10 blur-[140px]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Compelling Marketing Copy */}
        <div className="lg:col-span-5 flex flex-col justify-center text-center lg:text-left space-y-6">
          <div className="inline-flex items-center justify-center lg:justify-start space-x-2">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#793FDF] bg-[#793FDF]/10 rounded-full">
              AI Innovation
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-gray-900 leading-tight">
            See How It Fits, <br />
            <span className="text-[#793FDF]">Before You Buy.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0">
            No more guessing games or sizing doubts. Our integrated **AI Virtual Try-On** lets you instantly see exactly how our garments drape and fit on your body—right from our app.
          </p>

          {/* Quick Value Props */}
          <div className="pt-4 space-y-3 max-w-md mx-auto lg:mx-0 text-left">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xs">✓</div>
              <p className="text-sm font-medium text-gray-700">Visualize real-time sizing and fabric drape</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xs">✓</div>
              <p className="text-sm font-medium text-gray-700">Reduce returns and shop with absolute confidence</p>
            </div>
          </div>
        </div>

        {/* Right Side: Enhanced Video Wrapper Box */}
        <div className="lg:col-span-7 w-full flex justify-center">
          <div className="relative w-full max-w-[640px] rounded-2xl overflow-hidden shadow-[0_20px_50px_-12px_rgba(121,63,223,0.25)] border border-gray-100 bg-gray-50 p-2 sm:p-3">
            
            {/* Top Bar Window Mockup Accent */}
            <div className="absolute top-4 left-6 z-20 flex space-x-1.5 opacity-60">
              <div className="w-2.5 h-2.5 rounded-full bg-gray-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-gray-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-gray-400" />
            </div>

            {/* Video Container */}
            <div className="relative rounded-xl overflow-hidden bg-black  sm:aspect-video lg:aspect-square xl:aspect-[1052/876] flex items-center justify-center">
              <video
                src="/mp4/aitryon.mp4"
                loop
                muted
                autoPlay
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
              
              {/* Clean subtle vignette */}
              {/* <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" /> */}
              
              {/* Floating Live Indicator Badge */}
              {/* <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white text-[10px] sm:text-xs font-mono uppercase tracking-widest px-2.5 py-1 rounded-md border border-white/10 flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>App Demo</span>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Video30min;