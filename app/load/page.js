'use client';

import { useEffect, useState } from 'react';

// A pure grocery animation loader: items drop into a basket one by one.
const ITEMS = [
  { id: 'apple', color: '#4C6B4F' },
  { id: 'bread', color: '#C99A3B' },
  { id: 'milk', color: '#EDEAE0' },
  { id: 'tomato', color: '#C1443B' },
];

export default function Loading() {
  const [step, setStep] = useState(0); 
  const [bump, setBump] = useState(false); 

  useEffect(() => {
    const dropDuration = 900;
    const pause = 350;

    const timer = setTimeout(() => {
      setBump(true);
      setTimeout(() => setBump(false), 220);

      setTimeout(() => {
        setStep((s) => s + 1);
      }, pause);
    }, dropDuration);

    return () => clearTimeout(timer);
  }, [step]);

  const currentItem = ITEMS[step % ITEMS.length];

  return (
    <div className="h-screen flex items-center justify-center bg-white h-full w-full">
      <div className="relative h-24 w-28 flex items-end justify-center overflow-hidden">
        {/* falling item */}
        <div
          key={step}
          className="absolute w-6 h-6 rounded-md shadow-sm animate-drop"
          style={{ backgroundColor: currentItem.color }}
        />

        {/* basket */}
        <svg
          viewBox="0 0 100 60"
          className={`w-28 h-16 relative z-10 transition-transform duration-150 ${
            bump ? 'scale-105 -translate-y-1' : 'scale-100'
          }`}
        >
          <path
            d="M15 20 L25 55 L75 55 L85 20 Z"
            fill="none"
            stroke="#2B2118"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <line x1="20" y1="20" x2="80" y2="20" stroke="#2B2118" strokeWidth="3" />
          <path
            d="M32 20 C32 8, 68 8, 68 20"
            fill="none"
            stroke="#2B2118"
            strokeWidth="3"
          />
          <circle
            cx="34"
            cy="57"
            r="4"
            fill="#2B2118"
            className="origin-center animate-spin-slow"
          />
          <circle
            cx="66"
            cy="57"
            r="4"
            fill="#2B2118"
            className="origin-center animate-spin-slow"
          />
        </svg>
      </div>

      <style jsx>{`
        @keyframes drop {
          0% {
            transform: translateY(-64px) scale(0.9);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          75% {
            transform: translateY(6px) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(10px) scale(0.4);
            opacity: 0;
          }
        }
        .animate-drop {
          animation: drop 0.9s ease-in forwards;
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 1.4s linear infinite;
        }
      `}</style>
    </div>
  );
}