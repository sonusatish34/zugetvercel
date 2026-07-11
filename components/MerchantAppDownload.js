'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.unobserve(el);
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'reveal-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function TagFrame({ src, alt, w, h, chip }) {
  return (
    <div className="group relative w-full">
      <div className="relative rounded-[22px] border border-[#E4DDD1] bg-white p-3 shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-1.5 sm:p-4">
        <span className="absolute left-6 top-0 h-4 w-4 -translate-y-1/2 rounded-full border border-[#E4DDD1] bg-[#FAF7F2]" />
        <Image src={src} alt={alt} width={w} height={h} className="h-auto w-full rounded-2xl object-contain" priority />
      </div>
      {chip && (
        <div className="absolute -bottom-4 left-4 flex items-center gap-2 rounded-full bg-[#793FDF] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FAF7F2] shadow-lg">
          {chip}
        </div>
      )}
    </div>
  );
}

const MerchantAppDownload = () => {
  return (
    <section className="w-full bg-[#FAF7F2] px-6 py-20 text-[#1C1A17] md:px-12 lg:px-24">
      <style jsx global>{`
        .reveal { opacity: 0; transform: translateY(22px); transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-in { opacity: 1; transform: translateY(0); }
        @media (prefers-reduced-motion: reduce) { .reveal { animation: none !important; transition: none !important; transform: none !important; } }
      `}</style>

      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
        {/* DESKTOP SECTION */}
        <div className="flex flex-col gap-8 justify-between">
          <div className="space-y-4">
            <Reveal>
              <h2 className="font-[Barlow_Condensed,sans-serif] text-4xl font-extrabold uppercase tracking-tight md:text-5xl">
                Stock it. <span className="text-[#793FDF]">Price it.</span> Done.
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="text-lg text-[#6B6459]">List and manage your catalog from one dashboard.</p>
            </Reveal>
            <Reveal delay={160}>
              <button className="inline-flex items-center gap-2 rounded-full bg-[#1C1A17] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-transform hover:-translate-y-0.5">
                Open dashboard &rarr;
              </button>
            </Reveal>
          </div>
          <Reveal delay={200} className="w-full">
            <TagFrame src="/laptop-admin.png" alt="Desktop admin" w={1100} h={700} chip="1,204 SKUs synced" />
          </Reveal>
        </div>

        {/* MOBILE SECTION */}
        <div className="flex flex-col gap-8 justify-between">
          <div className="space-y-4">
            <Reveal>
              <h2 className="font-[Barlow_Condensed,sans-serif] text-4xl font-extrabold uppercase tracking-tight md:text-5xl">
                Sell & <span className="text-[#793FDF]">discount</span> on the go.
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="text-lg text-[#6B6459]">Launch sales and catch orders right from your pocket.</p>
            </Reveal>
            <Reveal delay={160}>
              <button className="inline-flex items-center gap-2 rounded-full bg-[#793FDF] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-transform hover:-translate-y-0.5">
                Get the app &rarr;
              </button>
            </Reveal>
          </div>
          <Reveal delay={200} className="w-full">
            <TagFrame src="/9022843.png" alt="Mobile app" w={600} h={600} chip="New order pinged" />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default MerchantAppDownload;