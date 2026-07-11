'use client';

import React, { useMemo, useState } from 'react';
import { Fraunces, Inter, IBM_Plex_Mono } from 'next/font/google';
import { Plus, Search, MessageCircle, ArrowUpRight } from 'lucide-react';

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
  { cat: 'Getting started', q: 'What is Zuget for Partners?', a: 'Zuget for Partners lets local boutiques and clothing stores sell online and reach customers across Hyderabad. Zuget handles all deliveries in 30 minutes or less, so you focus purely on fashion.' },
  { cat: 'Getting started', q: 'Who can become a Zuget partner?', a: "Any local boutique, clothing store, or fashion retailer in Hyderabad can partner with Zuget. Whether you're a small store or a multi-category shop, you're welcome to join." },
  { cat: 'Getting started', q: 'Is there a listing fee to join Zuget?', a: 'No listing fees to get started. You can create your seller account and begin onboarding completely free.' },
  { cat: 'Onboarding', q: 'How do I register as a seller on Zuget?', a: 'Signing up is simple. Fill in your shop details, upload your store logo, and complete the onboarding steps to get verified instantly.' },
  { cat: 'Onboarding', q: 'What details do I need to sign up?', a: "You'll need your business name and address, along with your bank account details for payouts. Verification is quick and happens right after onboarding." },
  { cat: 'Catalogue', q: 'What types of products can I list?', a: 'You can list any clothing items you sell: dresses, kurtas, jackets, ethnic wear, western wear, and more.' },
  { cat: 'Payments', q: 'How do I get paid?', a: "When a customer places an order from your store, Zuget processes the payment and auto-settles it directly to your registered bank account." },
  { cat: 'Delivery', q: 'Who handles delivery?', a: "Zuget manages all deliveries. Once an order is placed, Zuget's delivery network ensures the customer receives their order in 30 minutes or less." },
];

const categories = ['All', 'Getting started', 'Onboarding', 'Catalogue', 'Payments', 'Delivery'];

function Seam({ className = '' }) {
  return (
    <div
      className={`h-px w-full bg-gradient-to-r from-transparent via-[#793FDF]/50 to-transparent ${className}`}
    />
  );
}

export default function FAQSectionOwner() {
  const [activeCat, setActiveCat] = useState('All');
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
    <section className={`relative overflow-hidden bg-gradient-to-b from-[#faf9fe] via-[#f7f6fc] to-[#f4f2fa] px-4 py-16 sm:px-6 md:py-24 lg:px-8 ${fraunces.variable} ${inter.variable} ${plexMono.variable}`}>
      {/* Brand Ambient Background Glows */}
      <div className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#793FDF]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-14 md:mb-16">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#793FDF]" />
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#793FDF] font-semibold">
              Zuget for Partners · Hyderabad
            </span>
          </div>

          <h1 className="max-w-2xl text-[2.7rem] italic leading-[1] tracking-tight text-[#1a1625] sm:text-6xl md:text-7xl">
            Questions, answered.
          </h1>

          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#585366]">
            Everything about listing your store, getting paid, and delivering to customers in 30 minutes or less.
          </p>

          <div className="mt-8 max-w-md">
            <div className="group flex items-center rounded-full border border-[#e4e1eb] bg-white/90 px-5 py-3.5 shadow-[0_8px_30px_rgba(121,63,223,0.03)] backdrop-blur-md transition-all duration-300 ease-out hover:border-[#793FDF]/35 hover:shadow-[0_14px_45px_rgba(121,63,223,0.06)] focus-within:border-[#793FDF]/70 focus-within:shadow-[0_14px_45px_rgba(121,63,223,0.08)]">
              <Search className="mr-3 h-4 w-4 shrink-0 text-[#9691a3] transition-colors duration-300 group-focus-within:text-[#793FDF]" strokeWidth={1.75} />
              <input
                type="text"
                value={searchVal}
                onChange={(e) => {
                  setSearchVal(e.target.value);
                  setOpenIndex(null);
                }}
                placeholder="Search partner questions..."
                className="w-full bg-transparent text-[14px] text-[#1a1625] placeholder:text-[#9691a3] outline-none"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Mobile Categories Container */}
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

            {/* Desktop Sidebar Categories */}
            <div className="hidden lg:sticky lg:top-8 lg:block lg:space-y-1.5">
              {categories.map((cat) => {
                const isActive = activeCat === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCat(cat);
                      setOpenIndex(null);
                    }}
                    className={`group flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left transition-all duration-300 ease-out ${
                      isActive
                        ? 'bg-gradient-to-r from-[#793FDF] to-[#5b24bf] text-white shadow-[0_12px_30px_rgba(121,63,223,0.25)]'
                        : 'bg-white/0 text-[#585366] hover:-translate-y-0.5 hover:bg-white/70 hover:text-[#1a1625] hover:shadow-[0_10px_30px_rgba(121,63,223,0.04)]'
                    }`}
                  >
                    <span className="text-[15px]">{cat}</span>
                    <span className={`text-[11px] font-medium ${isActive ? 'text-purple-200' : 'text-[#9691a3]'}`}>
                      {String(countFor(cat)).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}

              <div className="mt-6 rounded-2xl border border-dashed border-[#e4e1eb] bg-white/60 p-4 backdrop-blur-sm">
                <p className="text-[13px] italic text-[#585366]">
                  30 minutes or less, every order, every store.
                </p>
              </div>
            </div>
          </div>

          {/* FAQ Accordion Section */}
          <div className="lg:col-span-8">
            <div className="space-y-3">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq) => {
                  const isOpen = openIndex === faq.originalIndex;

                  return (
                    <div
                      key={faq.originalIndex}
                      className={`group relative overflow-hidden rounded-2xl border bg-white/90 backdrop-blur-sm transition-all duration-300 ease-out ${
                        isOpen
                          ? 'border-[#793FDF]/60 shadow-[0_16px_45px_rgba(121,63,223,0.08)]'
                          : 'border-[#e8e5ee] shadow-[0_8px_30px_rgba(121,63,223,0.02)] hover:-translate-y-0.5 hover:border-[#793FDF]/40 hover:shadow-[0_14px_38px_rgba(121,63,223,0.05)]'
                      }`}
                    >
                      {/* Left side bullet anchor color adjusted to brand tints */}
                      <div className="pointer-events-none absolute left-4 top-[24px] h-3 w-3 rounded-full border border-[#793FDF]/40 bg-[#793FDF]/[0.05]" />

                      <button
                        onClick={() => setOpenIndex(isOpen ? null : faq.originalIndex)}
                        className="flex w-full items-start gap-4 py-5 pl-11 pr-5 text-left transition-colors duration-300"
                      >
                        <span className="mt-0.5 shrink-0 text-[11px] font-semibold text-[#793FDF]/80">
                          {String(faq.originalIndex + 1).padStart(2, '0')}
                        </span>
                        <span className="flex-1 text-[16px] leading-snug text-[#1a1625] transition-colors duration-300 group-hover:text-black">
                          {faq.q}
                        </span>
                        <Plus
                          className={`mt-0.5 h-4 w-4 shrink-0 text-[#793FDF] transition-transform duration-300 ease-out ${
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
                          <div className="pb-6 pl-11 pr-5">
                            <Seam className="mb-4 max-w-[3rem]" />
                            <p className="text-[14px] leading-relaxed text-[#585366]">
                              {faq.a}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#e4e1eb] bg-white/60 py-16 text-center backdrop-blur-sm">
                  <span className="mb-3 text-2xl italic text-[#585366]">
                    Nothing on the rack.
                  </span>
                  <p className="text-[13px] text-[#9691a3]">
                    Try another search term or browse a different topic.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Banner Content */}
        <div className="mt-16">
          <Seam className="mb-8" />
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#793FDF]/30 bg-white/80 text-[#793FDF] shadow-[0_8px_20px_rgba(121,63,223,0.04)]">
                <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-[17px] text-[#1a1625]">
                  Still have questions?
                </p>
                <p className="text-[13px] text-[#585366]">
                  Our partner success team is ready to help, anytime.
                </p>
              </div>
            </div>

            <button className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#793FDF] to-[#5b24bf] px-6 py-3 text-[12px] tracking-wide text-white shadow-[0_12px_30px_rgba(121,63,223,0.2)] transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-[0.98]">
              Get in touch
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}