"use client";

export default function AppDownloadToggle() {
  return (
    <div className="fixed bottom-2 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-xs px-6">
      <button
        onClick={() => {
          console.log("Redirecting to app store...");
        }}
        className="w-full flex items-stretch justify-between bg-[#F4F7F9] hover:brightness-95 active:scale-98 transition-all duration-200 rounded-2xl overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.12)] text-left"
      >
        {/* Left Side: Text Details */}
        <div className="flex flex-col justify-center pl-6 py-4 select-none">
          <span className="text-xl sm:text-xl font-black tracking-wider text-[#0B2238] uppercase leading-none">
            Download App
          </span>
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent text-xs font-extrabold">
            Fast Fashion Delivery
          </span>
        </div>

        {/* Right Side: Teal Angled Box with Icon */}
        <div
          className="bg-[#793FDF] flex items-center justify-center pl-8 pr-5 min-w-[76px] sm:min-w-[84px]"
          style={{ clipPath: "polygon(25% 0, 100% 0, 100% 100%, 0% 100%)" }}
        >
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
            />
          </svg>
        </div>
      </button>
    </div>
  );
}