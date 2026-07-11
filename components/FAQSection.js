'use client';

import React, { useMemo, useState } from 'react';
import { Fraunces, Inter, IBM_Plex_Mono } from 'next/font/google';
import { Plus, Search, MessageCircle, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

const faqs = [
  { cat: "General", q: "What is Zuget?", a: "Zuget is a fast fashion delivery app that brings trendy men's, women's, and kids' clothing right to your door — in as little as 30 minutes. Shop your city's latest styles at affordable prices." },
  { cat: "General", q: "Where is Zuget available?", a: "Zuget currently operates across select cities in India. Download the app and enter your address to check if we deliver to your location." },
  { cat: "Orders & Delivery", q: "How fast is delivery?", a: "We deliver in 30 minutes or less within your city — so you can order during your lunch break and wear it before your next meeting!" },
  { cat: "Orders & Delivery", q: "How do I track my order?", a: "You can track your order in real time directly through the Zuget app under the \"Track Order\" section." },
  { cat: "Orders & Delivery", q: "What areas do you deliver to?", a: "We deliver within supported city zones. Enter your address in the app to confirm delivery availability in your area." },
  { cat: "AI Try-On", q: "What is the AI Try-On feature?", a: "Zuget has a smart AI-powered virtual try-on that lets you preview how outfits look on you before you buy — no stepping into a store required. It works for men's and women's clothing including tops, ethnic wear, jeans, and more." },
  { cat: "AI Try-On", q: "Is the Try-On feature free to use?", a: "Yes! The virtual try-on feature is completely free for all Zuget app users." },
  { cat: "AI Try-On", q: "How accurate is the virtual try-on?", a: "Our AI is designed to give you a personalized, realistic preview of colors and designs on your body type so you can shop with confidence." },
  { cat: "Returns", q: "What is your return policy?", a: "We offer hassle-free returns. Visit the \"Returns\" section in the app or contact our support team to initiate a return." },
  { cat: "Returns", q: "How long does a refund take?", a: "Refund timelines vary by payment method but are typically processed within 5–7 business days after the return is confirmed." },
  { cat: "App & Account", q: "How do I download the Zuget app?", a: "You can download Zuget on the Apple App Store (https://apps.apple.com/in/app/zuget/id6756003689) or Google Play Store (https://play.google.com/store/apps/details?id=com.zuget.customer_app)." },
  { cat: "App & Account", q: "Do I need an account to shop?", a: "Yes, a Zuget account is required to place orders, use the try-on feature, and track your deliveries." },
  { cat: "Support", q: "How do I contact Zuget support?", a: "You can reach our support team via the Help Center in the app. We're quick to respond and always happy to help!" },
  { cat: "Support", q: "Do you have a merchant or delivery partner program?", a: "Yes! If you're interested in partnering with Zuget as a merchant or delivery partner, please refer to the relevant sections in the app or the website footer." },
];

const categories = ['All', 'General', 'Orders & Delivery', 'AI Try-On', 'Returns', 'App & Account', 'Support'];

function Seam({ className = '' }) {
  return (
    <div
      className={`h-px w-full bg-gradient-to-r from-transparent via-[#793FDF]/50 to-transparent ${className}`}
    />
  );
}

export default function FAQSectionOwner() {
  const [activeCat, setActiveCat] = useState('Orders & Delivery');
  const [searchVal, setSearchVal] = useState('');
  const [openIndex, setOpenIndex] = useState(null);

  const filteredFaqs = useMemo(() => {
    return faqs
      .map((faq, i) => ({ ...faq, originalIndex: i }))
      .filter((faq) => {
        const matchesCat = activeCat === 'All' || faq.cat === activeCat;
        const q = faq.q.toLowerCase();
        const a = faq.a.toLowerCase();
        const s = searchVal.toLowerCase();
        const matchesSearch = q.includes(s) || a.includes(s);
        return matchesCat && matchesSearch;
      });
  }, [activeCat, searchVal]);

  const countFor = (cat) =>
    cat === 'All' ? faqs.length : faqs.filter((f) => f.cat === cat).length;

  return (
    <section className={`relative overflow-hidden bg-gradient-to-b from-[#faf9fe] via-[#f7f6fc] to-[#f4f2fa] px-4 py-12 sm:px-6 md:py-16 lg:px-8 ${fraunces.variable} ${inter.variable} ${plexMono.variable}`}>
      {/* Brand Ambient Background Glows */}
      <div className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#793FDF]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="mx-auto max-w-5xl">
        {/* Adjusted spacing for a tighter layout */}
        <div className="mb-10 md:mb-12">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-6 bg-[#793FDF]" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#793FDF] font-semibold">
              Zuget Help Center
            </span>
          </div>

          {/* Reduced font scaling from 7xl down to an elegant 5xl footprint */}
          <h1 className="max-w-xl text-3xl italic leading-[1.1] tracking-tight text-[#1a1625] sm:text-4xl md:text-5xl">
            Questions, answered.
          </h1>

          {/* Clean concise description context */}
          <p className="mt-3.5 max-w-md text-[14px] leading-relaxed text-[#585366]">
            Fast fashion trends, delivered straight to your door step in under 30 minutes.
          </p>

          <div className="mt-6 max-w-sm">
            <div className="group flex items-center rounded-full border border-[#e4e1eb] bg-white/90 px-4 py-2.5 shadow-[0_4px_20px_rgba(121,63,223,0.02)] backdrop-blur-md transition-all duration-300 ease-out hover:border-[#793FDF]/35 focus-within:border-[#793FDF]/70">
              <Search className="mr-2.5 h-3.5 w-3.5 shrink-0 text-[#9691a3] transition-colors duration-300 group-focus-within:text-[#793FDF]" strokeWidth={1.75} />
              <input
                type="text"
                value={searchVal}
                onChange={(e) => {
                  setSearchVal(e.target.value);
                  setOpenIndex(null);
                }}
                placeholder="Search questions…"
                className="w-full bg-transparent text-[13px] text-[#1a1625] placeholder:text-[#9691a3] outline-none"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Mobile Tab Scroller Container */}
          <div className="lg:col-span-4">
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:hidden">
              {categories.map((cat) => {
                const isActive = activeCat === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCat(cat);
                      setOpenIndex(null);
                    }}
                    className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[12px] tracking-wide transition-all duration-300 ease-out active:scale-[0.98] ${
                      isActive
                        ? 'border-[#793FDF] bg-gradient-to-r from-[#793FDF] to-[#5b24bf] text-white shadow-[0_10px_25px_rgba(121,63,223,0.25)]'
                        : 'border-[#e4e1eb] bg-white text-[#585366] hover:border-[#793FDF]/30 hover:text-[#1a1625]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Desktop Navigation Sidebar Categories */}
            <div className="hidden lg:sticky lg:top-24 lg:block lg:space-y-1">
              {categories.map((cat) => {
                const isActive = activeCat === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCat(cat);
                      setOpenIndex(null);
                    }}
                    className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-all duration-200 ease-out ${
                      isActive
                        ? 'bg-gradient-to-r from-[#793FDF] to-[#5b24bf] text-white shadow-[0_8px_20px_rgba(121,63,223,0.15)]'
                        : 'bg-white/0 text-[#585366] hover:bg-white/70 hover:text-[#1a1625]'
                    }`}
                  >
                    <span className="text-[14px] font-medium">{cat}</span>
                    <span className={`text-[11px] font-medium ${isActive ? 'text-purple-200' : 'text-[#9691a3]'}`}>
                      {String(countFor(cat)).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accordion List Target UI */}
          <div className="lg:col-span-8">
            <div className="space-y-2.5">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq) => {
                  const isOpen = openIndex === faq.originalIndex;

                  return (
                    <div
                      key={faq.originalIndex}
                      className={`group relative overflow-hidden rounded-xl border bg-white/90 backdrop-blur-sm transition-all duration-300 ease-out ${
                        isOpen
                          ? 'border-[#793FDF]/60 shadow-[0_12px_35px_rgba(121,63,223,0.06)]'
                          : 'border-[#e8e5ee] shadow-[0_4px_20px_rgba(121,63,223,0.01)] hover:border-[#793FDF]/40'
                      }`}
                    >
                      <div className="pointer-events-none absolute left-4 top-[20px] h-2.5 w-2.5 rounded-full border border-[#793FDF]/40 bg-[#793FDF]/[0.05]" />

                      <button
                        onClick={() => setOpenIndex(isOpen ? null : faq.originalIndex)}
                        className="flex w-full items-start gap-3.5 py-4 pl-10 pr-4 text-left transition-colors duration-300"
                      >
                        <span className="mt-0.5 shrink-0 text-[10px] font-semibold text-[#793FDF]/80">
                          {String(faq.originalIndex + 1).padStart(2, '0')}
                        </span>
                        <span className="flex-1 text-[15px] font-medium leading-snug text-[#1a1625] transition-colors duration-300 group-hover:text-black">
                          {faq.q}
                        </span>
                        <Plus
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 text-[#793FDF] transition-transform duration-300 ease-out ${
                            isOpen ? 'rotate-45' : 'group-hover:scale-110'
                          }`}
                          strokeWidth={1.75}
                        />
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pb-5 pl-10 pr-4">
                            <Seam className="mb-3 max-w-[2.5rem]" />
                            <p className="text-[13.5px] leading-relaxed text-[#585366] break-words">
                              {faq.a}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="flex flex-col items-center rounded-xl border border-dashed border-[#e4e1eb] bg-white/60 py-12 text-center backdrop-blur-sm">
                  <span className="mb-2 text-xl italic text-[#585366]">
                    No results found.
                  </span>
                  <p className="text-[12px] text-[#9691a3]">
                    Try checking another search term or browse a different category selection.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Context Footer */}
        <div className="mt-12">
          <Seam className="mb-6" />
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#793FDF]/30 bg-white/80 text-[#793FDF]">
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-[15px] font-medium text-[#1a1625]">
                  Still have questions?
                </p>
                <p className="text-[12px] text-[#585366]">
                  Our support team is live inside the app and always happy to help.
                </p>
              </div>
            </div>

            <Link href={'/contact-us'} className="group flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#793FDF] to-[#5b24bf] px-5 py-2.5 text-[11px] tracking-wide text-white shadow-[0_8px_20px_rgba(121,63,223,0.15)] transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-[0.98]">
              Get in touch
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}