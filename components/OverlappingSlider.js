"use client";
import { useEffect, useState, useCallback } from 'react';
import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { FiChevronLeft, FiChevronRight, FiMapPin } from 'react-icons/fi';

export default function OverlappingSlider() {
  const [storeList, setStoreList] = useState([]);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true, 
      align: 'start',
      containScroll: 'keepSnaps'
    },
    [Autoplay({ delay: 4000, stopOnInteraction: false, playOnInit: true })]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    async function getStores() {
      try {
        const res = await fetch("https://dev.zuget.com/site/stores", {
          headers: { accept: "application/json" },
        });
        const data = await res.json();
        setStoreList(data?.results || []);
      } catch (error) {
        console.error("Failed to fetch stores", error);
        setStoreList([]);
      }
    }
    getStores();
  }, []);

  useEffect(() => {
    if (emblaApi && storeList.length > 0) {
      emblaApi.reInit();
    }
  }, [emblaApi, storeList]);

  return (
    <div className="w-full bg-neutral-50 py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            Our Network
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-neutral-900 tracking-tight mt-3">
            Explore Our Partner Stores
          </h2>
          <p className="mt-2 text-sm md:text-base text-neutral-500 max-w-xl font-medium">
            Discover trusted local businesses and top fashion hubs right around your neighborhood.
          </p>
        </div>

        {/* Desktop Navigation Controls */}
        <div className="hidden sm:flex items-center gap-2 mb-1">
          <button 
            onClick={scrollPrev}
            className="p-3 rounded-full border border-neutral-200 text-neutral-700 bg-white hover:bg-neutral-100 hover:text-neutral-900 active:scale-95 transition-all shadow-sm"
            aria-label="Previous slide"
          >
            <FiChevronLeft size={20} />
          </button>
          <button 
            onClick={scrollNext}
            className="p-3 rounded-full border border-neutral-200 text-neutral-700 bg-white hover:bg-neutral-100 hover:text-neutral-900 active:scale-95 transition-all shadow-sm"
            aria-label="Next slide"
          >
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Slider Wrapper */}
      <div className="relative max-w-7xl mx-auto">
        
        {/* Slider Viewport Container */}
        <div className="overflow-hidden w-full cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex gap-6 backface-hidden py-4"> {/* Added padding to allow card shadows to render cleanly */}
            {storeList?.map((user, idx) => (
              <div
                key={`${user.store_name}-${idx}`}
                className="flex-[0_0_75%] sm:flex-[0_0_48%] md:flex-[0_0_31%] lg:flex-[0_0_24%] min-w-0"
              >
                {/* Premium Card Container */}
                <div className="group flex flex-col w-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 border border-neutral-100">
                  
                  {/* Image Framework Wrapper */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                    <img
                      src={user.store_image_duplicate}
                      alt={user.store_name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  
                  {/* Elegant Details Section (Below the Image) */}
                  <div className="flex flex-col text-left p-4 bg-white border-t border-neutral-50">
                    <h3 className="text-base font-bold text-neutral-800 group-hover:text-indigo-600 transition-colors duration-300 truncate capitalize tracking-wide">
                      {user.store_name}
                    </h3>
                    
                    <div className="mt-1.5 flex items-center gap-1.5 text-neutral-500">
                      <FiMapPin className="text-neutral-400 flex-shrink-0" size={14} />
                      <span className="text-xs font-medium truncate">
                        {user.area_name || 'Hyderabad'}
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}