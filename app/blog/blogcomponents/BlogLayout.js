"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { CiSearch } from "react-icons/ci";
import { MdExplore } from "react-icons/md";
import { HiOutlineShoppingBag } from "react-icons/hi"; // Added premium shop icon
import { fireDb } from "@/components/firebase";
import { getDocs, collection } from "firebase/firestore";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"; // Elegant minimalist arrows

const BlogLayout = ({
  recommended = false,
  children,
  catg,
  onSearch = () => {},
}) => {
  const [cList, setCList] = useState([]);
  const [search, setSearch] = useState("");
  const scrollRef = useRef(null);

  // Fetch categories
  useEffect(() => {
    let isMounted = true;

    const fetchCategories = async () => {
      try {
        const snapshot = await getDocs(collection(fireDb, "catgforzuget"));
        if (!isMounted) return;

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setCList(data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };

    fetchCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  // Infinite scroll handler
  const handleInfiniteScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const maxScroll = container.scrollWidth / 3;

    if (container.scrollLeft <= 0) {
      container.scrollLeft = maxScroll;
    } else if (container.scrollLeft + container.offsetWidth >= container.scrollWidth) {
      container.scrollLeft = maxScroll;
    }
  };

  // Scroll buttons
  const scroll = (offset) => {
    scrollRef.current?.scrollBy({
      left: offset,
      behavior: "smooth",
    });
  };

  // Set initial scroll position
  useEffect(() => {
    if (cList.length && scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth / 3;
    }
  }, [cList]);

  // Memoized looped list
  const loopedList = useMemo(() => {
    return [...cList, ...cList, ...cList];
  }, [cList]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search, onSearch]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      
      {/* 🔹 Editorial E-commerce Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        
        {/* Main Brand Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-1 tracking-tighter">
            <span className="font-black lg:text-2xl text-lg uppercase tracking-widest text-slate-950 font-serif">
              Zuget
            </span>
            <span className="lg:text-[10px] text-[8px] uppercase font-bold tracking-widest bg-slate-900 text-white px-1.5 py-0.5 rounded-sm">
              Blogs
            </span>
          </Link>

          {/* Minimalist Search Bar */}
          <div className="flex-1 max-w-xs sm:max-w-md relative hidden sm:block">
            <CiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <input
              value={search}
              type="text"
              placeholder="Search trends, styles, collections..."
              onChange={(e) => setSearch(e.target.value)}
              className="w-full py-2 bg-slate-50 border border-slate-200/60 rounded-full pl-10 pr-4 text-xs text-slate-800 outline-none focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-all placeholder-slate-400"
            />
          </div>

          {/* Luxury Navigation Links & CTA */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/blog/explore-topics"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-950 font-semibold text-xs uppercase tracking-wider transition-colors py-2 px-3 rounded-lg hover:bg-slate-50"
            >
              <MdExplore className="size-4" />
              <span className="hidden md:inline">Topics</span>
            </Link>

            {/* Back to Store Action - Strong E-commerce link */}
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 bg-[#793FDF] hover:bg-[#6531be] text-white px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm transition-all duration-300"
            >
              <HiOutlineShoppingBag className="size-3.5" />
              <span className="lg:text-2xl text-[10px]">Shop Store</span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Sub-row */}
        <div className="px-4 pb-3 sm:hidden block">
          <div className="relative w-full">
            <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <input
              value={search}
              type="text"
              placeholder="Search fashion entries..."
              onChange={(e) => setSearch(e.target.value)}
              className="w-full py-2 bg-slate-50 border border-slate-200/60 rounded-full pl-9 pr-4 text-xs text-slate-800 outline-none"
            />
          </div>
        </div>

       
      </header>

      {/* Main Body Component Slots */}
      <div>
        {children}
      </div>

      {/* Embedded CSS utility override for tracking bars */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default BlogLayout;