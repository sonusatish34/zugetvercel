"use client"
import DownloadAppSection from '@/components/AppDownload';
import Categories from '@/components/Categories';
import SmoothScroll from '@/components/SmoothScroll';
import Testimonials from '@/components/Testimonials';
import React from 'react';
import Footer from '@/components/Footer';
import FAQSection from '@/components/FAQSection';
import FAQPage from '@/components/FAQPage';
import Image from 'next/image';
import CustomerBannerOrg from '@/components/CustomerBannerOrg';
import Video30min from '@/components/Video30min';
// const APPCAMPAIGNS = [
//   {
//     id: "01",
//     title: "AFTER DARK: CHAPTER 2",
//     subtitle: "WE ARE INFINITE WORLDS",
//     img: "/banner/11.png",
//     tag: "CYBERPUNK EDITORIAL",
//     color: "bg-neutral-900"
//   },
//   {
//     id: "02",
//     title: "NEO-MACHINA PROTOCOL",
//     subtitle: "DISSOLVING REALITIES",
//     img: "/banner/22.png",
//     tag: "TECH-WEAR CAPSULE",
//     color: "bg-zinc-900"
//   },
//   {
//     id: "03",
//     title: "SYNAPSE COUTURE",
//     subtitle: "THE EDIT LUXURY CLUB",
//     img: "/banner/33.jpeg",
//     tag: "AVANT-GARDE COUTURE",
//     color: "bg-stone-900"
//   }
// ];
// const CAMPAIGNS = [
//   {
//     id: "01",
//     title: "AFTER DARK: CHAPTER 2",
//     subtitle: "WE ARE INFINITE WORLDS",
//     img: "/banner/1b.png",
//     tag: "CYBERPUNK EDITORIAL",
//     color: "bg-neutral-900"
//   },
//   {
//     id: "02",
//     title: "NEO-MACHINA PROTOCOL",
//     subtitle: "DISSOLVING REALITIES",
//     img: "/banner/2b.png",
//     tag: "TECH-WEAR CAPSULE",
//     color: "bg-zinc-900"
//   },
//   {
//     id: "03",
//     title: "SYNAPSE COUTURE",
//     subtitle: "THE EDIT LUXURY CLUB",
//     img: "/banner/3b.png",
//     tag: "AVANT-GARDE COUTURE",
//     color: "bg-stone-900"
//   }
// ];

export default function Ark8OverlappingScroll() {
  return (
    <>
      <div className="w-full antialiased selection:bg-white selection:text-black ">

        {/* Fixed Luxury Navigation Frame */}
        {/* <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-4 mix-blend-difference">
          <div className="text-xl tracking-[0.25em]">ZUGET</div>
          <nav className="hidden md:flex gap-1 bg-white border border-neutral-800 p-0.5">
            <button className="text-[11px] font-bold uppercase tracking-widest text-black px-4 py-1.5 hover:bg-neutral-100 transition-colors">Shop</button>
            <button className="text-[11px] font-bold uppercase tracking-widest text-black px-4 py-1.5 bg-neutral-100">Collections</button>
            <button className="text-[11px] font-bold uppercase tracking-widest text-black px-4 py-1.5 hover:bg-neutral-100 transition-colors">Explore</button>
          </nav>
          <div className="flex gap-4 text-xs font-mono text-white tracking-widest bg-black/40">
            <span className="cursor-pointer hover:text-white transition-colors">BLOG</span>
            <span className="cursor-pointer hover:text-white transition-colors">ABOUT</span>
          </div>
        </header> */}

        {/* Main Container Setup */}

      </div>
      <CustomerBannerOrg />
      <Categories />
      <Video30min/>
      {/* <Image src={'/banner/30min.png'} width={1000} height={1000}  className='w-full h-auto' alt='k'/> */}
      <DownloadAppSection />
      <Testimonials />
      <FAQSection />
      <Footer />
      {/* <ModeToggle/> */}
    </>
  );
}