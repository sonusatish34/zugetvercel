import { useEffect, useRef } from "react";

const testimonials = [
  {
    id: 1,
    name: "Neha M.",
    role: "Verified Buyer",
    initials: "NM",
    accent: "bg-purple-500",
    text: "Zuget makes shopping incredibly easy and convenient. The app is simple to use, orders are easy to track, and the overall experience is smooth and hassle-free. Highly recommended!",
  },
  {
    id: 2,
    name: "Shreyash N.",
    role: "Local Reviewer",
    initials: "SN",
    accent: "bg-indigo-500",
    text: "Amazing experience! I ordered multiple items, tried them at home, kept my favorites, and returned the rest instantly. The delivery executive waited outside safely, making the process perfectly seamless.",
  },
  {
    id: 3,
    name: "Priya R.",
    role: "Trendsetter Elite",
    initials: "PR",
    accent: "bg-pink-500",
    text: "Great service and outstanding support. The team responded promptly and ensured everything was handled smoothly from start to finish. Essential app for weekend outfits!",
  },
  {
    id: 4,
    name: "Aarav S.",
    role: "Regular Customer",
    initials: "AS",
    accent: "bg-teal-500",
    text: "Ordered it during my lunch break, used the virtual try-on to see how it looked, and it arrived before my meeting started. The speed and convenience were absolutely unbelievable!",
  },
  {
    id: 5,
    name: "Rohan K.",
    role: "Daily Shopper",
    initials: "RK",
    accent: "bg-amber-500",
    text: "Extremely reliable platform. Getting items delivered right to your doorstep within minutes completely changes how we plan our wardrobes.",
  },
  {
    id: 6,
    name: "Ananya P.",
    role: "Fashion Enthusiast",
    initials: "AP",
    accent: "bg-rose-500",
    text: "The selection of local partner stores is great. Super authentic items and exceptionally fast fulfillment ecosystem. Love using Zuget for last-minute party edits!",
  },
];

export default function Testimonials() {
  const carouselRef = useRef(null);

  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    const cards = container.children;
    if (!cards.length) return;

    let currentIndex = 0;

    const autoScroll = setInterval(() => {
      currentIndex = (currentIndex + 1) % cards.length;

      container.scrollTo({
        left: cards[currentIndex].offsetLeft,
        behavior: "smooth",
      });
    }, 2000);

    return () => clearInterval(autoScroll);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#f7f9fc] py-16 md:py-24">
      {/* Background Glow */}
      <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />
      <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="rounded-full bg-violet-100 px-4 py-1 text-sm font-medium text-violet-700">
            Testimonials
          </span>

          <h2 className="mt-5 text-3xl font-bold text-slate-900 md:text-5xl">
            Loved by fashion lovers
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-500 md:text-base">
            Thousands of shoppers trust Zuget for discovering trends, trying
            outfits at home, and getting their favorite styles delivered in
            minutes.
          </p>
        </div>

        {/* ================= MOBILE CAROUSEL ================= */}
        <div
          ref={carouselRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:hidden scrollbar-hide"
        >
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="min-w-[88%] snap-center rounded-3xl border border-white/50 bg-white/90 p-6 backdrop-blur-sm shadow-[0_10px_35px_rgba(15,23,42,0.06)]"
            >
              {/* User */}
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white ${item.accent}`}
                >
                  {item.initials}
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </div>

              {/* Text */}
              <p className="mt-5 text-[15px] leading-7 text-slate-600">
                "{item.text}"
              </p>

              {/* Footer */}
              <div className="mt-6 flex items-center justify-between">
                <div className="flex text-yellow-400">★★★★★</div>
                <div className="text-3xl font-serif text-violet-200">"</div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= DESKTOP GRID ================= */}
        <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={item.id}
              className={`group rounded-3xl border border-white/50 bg-white/90 p-6 backdrop-blur-sm
              shadow-[0_10px_35px_rgba(15,23,42,0.06)]
              transition-all duration-500
              hover:-translate-y-3
              hover:shadow-[0_25px_60px_rgba(15,23,42,0.12)]
              ${
                index % 3 === 1
                  ? "hover:-rotate-[3deg]"
                  : "hover:rotate-[2.5deg]"
              }`}
            >
              {/* User */}
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white ${item.accent}`}
                >
                  {item.initials}
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </div>

              {/* Text */}
              <p className="mt-5 text-[15px] leading-7 text-slate-600">
                "{item.text}"
              </p>

              {/* Footer */}
              <div className="mt-6 flex items-center justify-between">
                <div className="flex text-yellow-400">★★★★★</div>
                <div className="text-3xl font-serif text-violet-200">"</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}