"use client"
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IoIosArrowDown, IoIosArrowBack, IoIosArrowForward, IoIosMenu, IoIosClose, IoIosArrowForward as IoIosChevronRight } from "react-icons/io";
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';

const SLIDES = [
  { id: 2, url: '/banner/3b.png' }, 
  { id: 3, url: '/banner/3b.png' }, 
  { id: 4, url: '/banner/2b.png' }, 
  { id: 5, url: '/banner/1b.png' }
];

const CATS = {
  men: [
    { t: "Topwear", i: ["T-Shirt", "Shirt", "Sweatshirt", "Jacket", "Blazer", "Hoodie"] }, 
    { t: "Bottomwear", i: ["Jeans", "Shorts", "Trousers", "Cargo Pants"] }, 
    { t: "Active & Sports", i: ["Tracksuit", "Sportswear", "Swimwear"] }, 
    { t: "Traditional & Loungewear", i: ["Kurta", "Ethnic Wear", "Nightwear"] }, 
    { t: "Featured Collections", i: ["New Arrivals", "Best Sellers", "Daily Drops", "Trending Now"] }
  ],
  women: [
    { t: "Topwear & Dresses", i: ["Top", "Dress", "Sweatshirt", "Jacket", "Sweater", "Frocks"] }, 
    { t: "Bottomwear", i: ["Skirt", "Leggings", "Palazzo", "Capris"] }, 
    { t: "Traditional Wear", i: ["Kurti", "Ethnic Wear", "Saree"] }, 
    { t: "Co-ords & Utilities", i: ["Jumpsuit", "Dungarees"] }, 
    { t: "Featured Collections", i: ["New Arrivals", "Daily Drops", "Festive Specials", "Western Edit"] }
  ],
  footwear: [
    { t: "Men's Footwear", i: ["Sports Shoes", "Casual Shoes", "Formal Shoes", "Sneakers", "Sandals & Floaters", "Flip Flops"] }, 
    { t: "Women's Footwear", i: ["Flats & Ballerinas", "Heels & Wedges", "Casual Shoes", "Sports Shoes", "Sneakers", "Sandals & Slides"] }, 
    { t: "Kids Footwear", i: ["School Shoes", "Sports Shoes", "Sandals & Loafers", "Flip Flops & Slides"] }, 
    { t: "Essentials", i: ["Socks", "Shoe Care Kits", "Insoles"] }, 
    { t: "Trending Styles", i: ["Chunky Sneakers", "Loafers", "Slider Packs", "Active Run"] }
  ]
};

const CustomerBannerOrg = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMobileCat, setActiveMobileCat] = useState('men');

  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: 30 }, 
    [Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: false }), Fade()]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    
    const hClick = (e) => {
      if (isOpen && !menuRef.current?.contains(e.target) && !buttonRef.current?.contains(e.target)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', hClick);
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      document.removeEventListener('mousedown', hClick);
    };
  }, [isOpen]);

  return (
    <div className="w-full flex flex-col bg-slate-50 relative min-h-screen">
      {/* Header Element - Transparent Blur Backing */}
      <header className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md px-4 md:px-8 lg:px-12 xl:px-28 h-[80px] flex justify-between items-center border-b border-black/5 z-50 transition-colors">
        <div className="flex items-center gap-4 lg:gap-8 h-full">
          {/* Hamburger Menu on Left for Mobile */}
          <button 
            ref={buttonRef} 
            className="lg:hidden flex items-center justify-center p-1 text-slate-700 hover:text-black transition-colors" 
            onClick={() => setIsOpen(!isOpen)} 
            aria-label="Toggle menu"
          >
            <IoIosMenu size={28} />
          </button>

          <Link href="/" className="text-2xl font-black tracking-wide text-black shrink-0">
            <span className="text-[#793FDF]">Zuget</span>
          </Link>
          
          <div className="hidden sm:flex flex-col leading-tight select-none border-l border-slate-300 pl-4">
            <span className="text-[9px] font-extrabold tracking-widest  text-[#793FDF]">30 Min Delivery</span>
            <span className="flex items-center gap-1 text-xs font-bold text-black cursor-pointer">Hyderabad <IoIosArrowDown size={12} /></span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex h-full items-center">
            <ul className="flex h-full gap-x-4 xl:gap-x-8 font-bold text-[13px] tracking-wider text-slate-800 ">
              {Object.keys(CATS).map((k) => (
                <li key={k} className="group/nav h-full flex items-center">
                  <Link href={`/${k}`} className="h-full flex items-center px-1 border-b-4 border-transparent group-hover/nav:border-b-[#793FDF] transition-all text-gray-800 font-extrabold tracking-widest text-[13px] capitalize">{k}</Link>
                  {/* Mega Dropdown */}
                  <div className="absolute top-[80px] left-0 w-full bg-white border-b border-slate-200 shadow-xl opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-200 z-50 pointer-events-none group-hover/nav:pointer-events-auto">
                    <div className="max-w-[1200px] mx-auto grid grid-cols-5 gap-6 p-8 px-12 normal-case">
                      {CATS[k].map((col, idx) => (
                        <div key={idx} className="flex flex-col gap-2.5 text-xs">
                          <h5 className="font-extrabold text-[#793FDF] border-b border-slate-100 pb-1.5 mb-1.5  tracking-wider text-[11px]">{col.t}</h5>
                          <ul className="flex flex-col gap-2 text-slate-600 font-semibold">
                            {col.i.map((item, i) => (
                              <li key={i} className="hover:text-black transition-colors">
                                <Link href={`/${k}/${item.toLowerCase().replace(/ /g, '-')}`}>{item}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
              {/* <li className="h-full flex items-center"><Link href="/home" className="px-1 border-b-4 border-transparent hover:border-b-[#793FDF] text-gray-800 font- tracking-widest text-[13px]">Home</Link></li> */}
              <div className="hidden md:flex items-center gap-x-4 xl:gap-x-6 text-slate-800 h-full font-bold text-xs tracking-wider">
              
                <Link  href={`/home`} className="border-b-4 border-transparent hover:border-b-[#793FDF] py-7 capitalize font-extrabold">Home</Link>
            </div>
            </ul>
          </nav>
        </div>

        {/* Desktop Aux Links */}
        <div className="hidden md:flex items-center gap-x-4 xl:gap-x-6 text-slate-800 h-full  font-bold text-xs tracking-wider">
          {['blog', 'contact', 'about'].map((link) => (
            <Link key={link} href={`/${link}`} className="border-b-4 border-transparent hover:border-b-[#793FDF] py-7 capitalize font-extrabold">{link}</Link>
          ))}
        </div>
      </header>

      {/* Mobile Sliding Sidebar */}
      <div className={`fixed inset-0 bg-black/50 z-[100] transition-opacity duration-300 lg:hidden ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <nav 
          ref={menuRef} 
          className={`absolute top-0 left-0 h-full w-[82%] sm:w-[65%] bg-white shadow-2xl transition-transform duration-300 flex flex-col ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <button 
            onClick={() => setIsOpen(false)} 
            className="absolute top-4 right-4 text-slate-600 hover:text-black z-20 bg-white/80 p-1.5 rounded-full shadow"
            aria-label="Close panel"
          >
            <IoIosClose size={24} />
          </button>

          <div className="relative w-full aspect-[2.4/1] bg-gradient-to-r from-pink-100 to-orange-100 shrink-0 flex items-center justify-center overflow-hidden border-b border-slate-100">
            <div className="absolute top-3 left-3 bg-rose-500 text-white font-black text-[10px] px-1.5 py-0.5 rounded-sm shadow-sm">
              ₹300 OFF
            </div>
            <div className="p-4 text-center">
              <p className="text-rose-600 font-black text-lg tracking-wide m-0">FLAT ₹300 OFF</p>
              <p className="text-[10px] font-bold text-slate-700 tracking-tight mt-0.5">ON YOUR 1ST ORDER + EXCITING OFFERS</p>
              <span className="inline-block mt-2 text-xs font-black text-white bg-slate-900 px-3 py-1 rounded shadow-sm hover:bg-black transition-colors  tracking-wider">Sign Up. Login</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-2">
            {Object.keys(CATS).map((categoryKey) => {
              const isSelected = activeMobileCat === categoryKey;
              return (
                <div key={categoryKey} className="border-b border-slate-100">
                  <button
                    onClick={() => setActiveMobileCat(isSelected ? null : categoryKey)}
                    className="w-full px-5 py-4 flex justify-between items-center text-left focus:outline-none group"
                  >
                    <span className={`text-sm font-black tracking-wide capitalize ${isSelected ? "text-[#793FDF]" : "text-slate-900"}`}>
                      {categoryKey}
                    </span>
                    <IoIosArrowDown size={16} className={`text-slate-400 transition-transform duration-200 ${isSelected ? "rotate-180 text-[#793FDF]" : ""}`} />
                  </button>

                  {isSelected && (
                    <div className="bg-slate-50/60 px-5 pb-3 divide-y divide-slate-100">
                      {CATS[categoryKey].map((subcategory, sIdx) => (
                        <div key={sIdx} className="py-2.5 first:pt-1 last:pb-1">
                          <p className="text-[11px] font-extrabold text-slate-400  tracking-widest mb-1.5">{subcategory.t}</p>
                          <div className="grid grid-cols-1 gap-2 pl-1">
                            {subcategory.i.map((item, iIdx) => (
                              <Link
                                key={iIdx}
                                href={`/${categoryKey}/${item.toLowerCase().replace(/ /g, '-')}`}
                                onClick={() => setIsOpen(false)}
                                className="flex justify-between items-center text-[13px] font-semibold text-slate-700 py-1 hover:text-black transition-colors"
                              >
                                <span>{item}</span>
                                <IoIosChevronRight size={14} className="text-slate-300 group-hover:text-slate-500" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="px-5 py-4">
              <Link 
                href="/home" 
                onClick={() => setIsOpen(false)}
                className="block text-sm font-black text-slate-900 tracking-wide hover:text-[#793FDF] transition-colors"
              >
                Home
              </Link>
            </div>
          </div>
        </nav>
      </div>

      {/* Main Content View */}
      <main className="flex-1 w-full flex flex-col">
        {/* Removed pt-[80px] to allow slide images to stretch all the way to the top under the transparent navbar */}
        <div className="w-full pt-20 relative group/slider">
          <div className="overflow-hidden w-full" ref={emblaRef}>
            <div className="flex">
              {SLIDES.map((slide, idx) => (
                <div key={slide.id} className="flex-[0_0_100%] min-w-0 relative">
                  {/* Scaled viewport settings so heights comfortably fill up display spaces */}
                  <div className="w-full aspect-[4/3] sm:aspect-[16/10] md:h-[480px] lg:h-screen relative overflow-hidden bg-slate-100">
                    <Image 
                      src={slide.url} 
                      alt="Banner Image" 
                      fill 
                      sizes="100vw" 
                      className="object-cover" 
                      priority={idx === 0} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Slider Controls */}
          <button onClick={() => emblaApi?.scrollPrev()} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/20 rounded-full text-white/80 hover:text-white hover:bg-black/40 md:opacity-0 md:group-hover/slider:opacity-100 transition-all duration-200" aria-label="Previous"><IoIosArrowBack size={28} /></button>
          <button onClick={() => emblaApi?.scrollNext()} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/20 rounded-full text-white/80 hover:text-white hover:bg-black/40 md:opacity-0 md:group-hover/slider:opacity-100 transition-all duration-200" aria-label="Next"><IoIosArrowForward size={28} /></button>
        </div>
      </main>
    </div>
  );
};

export default CustomerBannerOrg;