import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const categories = [
  { id: 1, name: "Cargo-Pants", image: "/categories/Cargo-Pants.png" },
  { id: 3, name: "Dress", image: "/categories/Dress.png" },
  { id: 4, name: "Hoodie", image: "/categories/Hoodie.png" },
  { id: 5, name: "Jeans", image: "/categories/Jeans.png" },
  { id: 6, name: "Jumpsuit", image: "/categories/Jumpsuit.png" },
  { id: 7, name: "Kids-Wear", image: "/categories/Kids-Wear.png" },
  { id: 8, name: "Kurti", image: "/categories/Kurti.png" },
  { id: 9, name: "Leggings", image: "/categories/Leggings.png" },
  { id: 11, name: "Sarees", image: "/categories/Sarees.png" },
  { id: 12, name: "Shirt", image: "/categories/Shirt.png" },
  { id: 13, name: "Shorts", image: "/categories/Shorts.png" },
  { id: 14, name: "T-Shirts", image: "/categories/T-Shirts.png" },
  { id: 15, name: "Top", image: "/categories/Top.png" },
  { id: 16, name: "Trousers", image: "/categories/Trousers.png" },
];

export default function Categories() {
  return (
    <section className="bg-white lg:py-20 py-12 px-6 sm:px-12 lg:px-24">
      <div className="max-w-[1400px] mx-auto">

        {/* Minimalist, Clean Header */}
        <div className="w-full lg:mb-16 mb-8 flex flex-col items-center text-center">
          <span className="text-[10px] font-medium tracking-[0.4em] uppercase text-[#793FDF] mb-3">
            Find Your Style
          </span>
          <h2 className="text-xl sm:text-2xl font-light tracking-[0.15em] text-neutral-900 uppercase">
            Shop By Category
          </h2>
          <div className="mt-3 h-[1px] w-12 bg-neutral-200" />
        </div>

        {/* High-End, Balanced Grid Layout */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-x-4 gap-y-12 justify-center">
          {categories.map((category) => (
            <Link 
              key={category.id}
              href={`/customer/products?item_name=${category.name}`}
              className="group flex flex-col items-center w-full cursor-pointer text-center"
            >
              {/* Downsized Image Frame with Luxury Editorial Bouncing Feel */}
              <div className="relative w-[85%] aspect-square rounded-full overflow-hidden bg-neutral-50 border border-neutral-100 transition-all duration-700 ease-out group-hover:shadow-[0_20px_40px_rgba(121,63,223,0.06)] group-hover:border-neutral-200">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-w-640px) 30vw, (max-w-1024px) 20vw, 12vw"
                  className="object-cover object-top p-1 rounded-full transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Clean, luxury glass overlay on hover */}
                <div className="absolute inset-0 bg-neutral-950/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
              
              {/* Refined, Centered Typography */}
              <div className="mt-4 flex flex-col items-center gap-1.5 w-full px-1">
                <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-600 transition-colors duration-300 group-hover:text-neutral-950 whitespace-nowrap overflow-hidden text-ellipsis max-w-full">
                  {category.name.replace(/-/g, ' ')}
                </h4>
                
                {/* Tiny Minimal Dot Indicator */}
                <span className="w-1 h-1 rounded-full bg-[#793FDF] scale-0 group-hover:scale-100 transition-transform duration-500 ease-out" />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}