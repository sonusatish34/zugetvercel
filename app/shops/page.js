"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { IoIosArrowDown } from "react-icons/io";

function DeliveryBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 bg-[#793FDF]/30 backdrop-blur-sm border border-[#793FDF]/20 text-white text-[10px] font-bold tracking-widest uppercase rounded-md px-2.5 py-1 shadow-sm">
      <span className="w-1.5 h-1.5 rounded-full bg-[#793FDF] animate-pulse inline-block" />
      30 min
    </span>
  );
}

function StoreCard({ store }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  const hasValidImage = store?.store_image_duplicate && 
    typeof store.store_image_duplicate === 'string' && 
    store.store_image_duplicate.trim() !== "";

  return (
    <Link href={'#'} className="group flex flex-col w-full cursor-pointer transition-all duration-300">
      <div className="relative overflow-hidden rounded-2xl w-full aspect-[4/3] bg-slate-200 border border-slate-100 shadow-sm transition-shadow duration-300 group-hover:shadow-lg">
        
        {(!imgLoaded || !hasValidImage) && (
          <div className="absolute inset-0 bg-slate-200 animate-pulse z-0" />
        )}
        
        {hasValidImage ? (
          <Image
            src={store.store_image_duplicate}
            alt={store.store_name || "Store Image"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            onLoad={() => setImgLoaded(true)}
            className={`object-cover object-top transition-transform duration-700 group-hover:scale-105 z-10 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
            unoptimized
          />
        ) : null}

        <div className="absolute top-3 left-3 z-20">
          <DeliveryBadge />
        </div>
      </div>

      <div className="pt-3 pb-1 px-1">
        <h3 className="font-bold text-slate-800 text-base md:text-lg leading-tight capitalize truncate transition-colors group-hover:text-[#793FDF]">
          {store.store_name}
        </h3>

        {store.area_name && (
          <div className="flex items-center gap-1 mt-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#793FDF" className="flex-shrink-0">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
            </svg>
            <span className="text-slate-500 text-xs font-semibold capitalize truncate">
              {store.area_name}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}

export default function StoreGridPage() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const [storeList, setStoreList] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // Lock scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [isOpen]);

  // Close mobile menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current && !menuRef.current.contains(event.target) &&
        buttonRef.current && !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  /* ── Fetch stores ── */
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
      } finally {
        setLoading(false);
      }
    }
    getStores();
  }, []);

  /* ── Filter lists based on Search input ── */
  const filteredStores = storeList.filter((store) => {
    const nameMatch = store.store_name?.toLowerCase().includes(searchQuery.toLowerCase());
    const areaMatch = store.area_name?.toLowerCase().includes(searchQuery.toLowerCase());
    return nameMatch || areaMatch;
  });

  const SkeletonCard = () => (
    <div className="flex flex-col w-full">
      <div className="rounded-2xl w-full aspect-[4/3] bg-slate-200 animate-pulse border border-slate-100" />
      <div className="pt-3 px-1 gap-1.5 flex flex-col">
        <div className="h-4 bg-slate-200 animate-pulse rounded-md w-3/4" />
        <div className="h-3 bg-slate-200 animate-pulse rounded-md w-1/2" />
      </div>
    </div>
  );

  return (
    <div className="w-full min-h-screen flex flex-col bg-slate-50 ">
      
      {/* 1. NAVIGATION BAR */}
      <header className="w-full bg-white px-5 md:px-12 lg:px-20 py-4 md:py-5 flex justify-between items-center shadow-sm border-b border-slate-200 z-50">
        
        {/* Location Dropdown */}
        <div className="flex items-center gap-3 cursor-pointer select-none group">
          <div className="flex flex-col leading-tight">
            <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#793FDF]">
              30 Min Delivery
            </span>
            <span className="flex items-center gap-1 text-sm font-bold text-black">
              Hyderabad <IoIosArrowDown className="text-black animate-pulse" size={16} />
            </span>
          </div>
        </div>

        {/* LOGO */}
        <Link href="/customer" className="tracking-wide text-2xl md:text-3xl font-black tracking-tighter transition-all active:scale-95 text-black">
          <span className="text-[#793FDF]">Zuget</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:block">
          <ul className="flex gap-x-10 font-bold text-sm tracking-wide text-black">
            {['Home', 'Shops', 'Contact Us', 'About Us'].map((item, idx) => (
              <li key={idx}>
                <Link
                  href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                  className="relative py-1 transition-all duration-300 hover:text-[#793FDF] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#793FDF] hover:after:w-full after:transition-all after:duration-300"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Hamburger Menu Trigger */}
        <div className="lg:hidden block z-50">
          <button
            ref={buttonRef}
            className="relative flex flex-col justify-center items-center w-8 h-8 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span className={`block w-6 h-[2px] rounded-full bg-[#793FDF] transition-all duration-300 ease-out ${isOpen ? "bg-slate-900 rotate-45 translate-y-1.5" : "-translate-y-1"}`} />
            <span className={`block w-6 h-[2px] rounded-full bg-[#793FDF] transition-all duration-300 ease-out ${isOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`block w-6 h-[2px] rounded-full bg-[#793FDF] transition-all duration-300 ease-out ${isOpen ? "bg-slate-900 -rotate-45 -translate-y-1.5" : "translate-y-1"}`} />
          </button>
        </div>

        {/* Mobile Sliding Drawer */}
        <nav
          ref={menuRef}
          aria-label="Mobile Navigation"
          className={`
            fixed top-0 right-0 h-screen w-[75%] sm:w-[50%]
            bg-white border-l border-slate-100
            shadow-[-10px_0_40px_rgba(0,0,0,0.1)]
            transition-transform duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]
            ${isOpen ? "translate-x-0" : "translate-x-full"}
          `}
        >
          <div className="p-8 pt-28 flex flex-col gap-6 text-xl font-bold text-slate-800">
            {['Home', 'Shops', 'About Us', 'Contact Us'].map((item, idx) => (
              <Link
                key={idx}
                href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                className="hover:text-[#793FDF] hover:translate-x-2 transition-all duration-200 border-b border-slate-100 pb-4"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* 2. MAIN GRID LAYOUT CONTENT */}
      <main className="flex-grow py-8 max-w-[1400px] mx-auto w-full px-5 sm:px-8 lg:px-12 select-none">
        
        {/* Search Input Bar */}
        <div className="flex justify-end mb-8">
          <div className="relative flex items-center w-full sm:w-[300px]">
            <Search size={16} className="absolute left-3.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search stores or locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 pl-10 pr-9 py-2 rounded-full text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#793FDF] focus:ring-2 focus:ring-[#793FDF]/10 shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 p-0.5 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>

        {/* Responsive 4-Column Grid Display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8">
          {loading
            ? Array(8)
                .fill(null)
                .map((_, i) => <SkeletonCard key={`skeleton-${i}`} />)
            : filteredStores.map((store, ind) => (
                <StoreCard key={ind} store={store} />
              ))}
        </div>

        {/* Empty State */}
        {!loading && filteredStores.length === 0 && (
          <div className="text-center py-16 text-slate-400 bg-white/50 border border-dashed border-slate-200 rounded-2xl mt-6">
            <p className="text-base font-semibold text-slate-700">No matching stores discovered</p>
            <p className="text-xs text-slate-400 mt-1">Try optimizing your location query parameters or name strings.</p>
          </div>
        )}
      </main>
    </div>
  );
}