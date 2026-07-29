import React, { useState, useEffect } from 'react';
import { Phone, Flame, Truck, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  onOrderClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOrderClick }) => {
  // Ticking countdown timer
  const [timeLeft, setTimeLeft] = useState({
    hours: 3,
    minutes: 56,
    seconds: 9,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 3, minutes: 56, seconds: 9 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDigit = (num: number) => num.toString().padStart(2, '0');

  return (
    <header className="sticky top-0 z-50 w-full shadow-2xl">
      {/* Top Banner Bar */}
      <div className="bg-gradient-to-r from-red-950 via-red-700 to-red-950 text-white border-b border-red-500/30 px-3 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium">
          {/* Offer & Free Delivery */}
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 bg-red-900/80 px-2 py-0.5 rounded-full border border-red-400/40 text-amber-300 font-bold text-xs animate-pulse">
              <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              সীমিত সময়ের জন্য
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 bg-amber-400 text-red-950 px-2.5 py-0.5 rounded-full font-bold text-xs shadow-sm">
              <Truck className="w-3.5 h-3.5" />
              ফ্রি ডেলিভারি!
            </span>
          </div>

          {/* Countdown Timer */}
          <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-full border border-red-500/30">
            <span className="text-red-200 text-xs hidden sm:inline">সময় বাকি:</span>
            <div className="flex items-center gap-1 font-mono font-bold text-amber-300">
              <span className="bg-red-950 border border-red-500/50 px-1.5 py-0.5 rounded text-xs">
                {formatDigit(timeLeft.hours)}
              </span>
              <span className="text-red-400 animate-pulse">:</span>
              <span className="bg-red-950 border border-red-500/50 px-1.5 py-0.5 rounded text-xs">
                {formatDigit(timeLeft.minutes)}
              </span>
              <span className="text-red-400 animate-pulse">:</span>
              <span className="bg-red-950 border border-red-500/50 px-1.5 py-0.5 rounded text-xs">
                {formatDigit(timeLeft.seconds)}
              </span>
            </div>
          </div>

          {/* CTA Top Link */}
          <button
            onClick={onOrderClick}
            className="flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-red-950 font-bold px-3 py-1 rounded-full text-xs shadow-md transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>অর্ডার করুন</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Brand Logo Header */}
      <div className="bg-[#0f0305]/95 backdrop-blur-md border-b border-red-900/30 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 via-red-600 to-amber-300 p-0.5 shadow-lg shadow-red-900/50">
              <div className="w-full h-full bg-[#120204] rounded-full flex items-center justify-center border border-amber-400/30">
                <span className="text-amber-400 font-extrabold text-lg tracking-tighter">KH</span>
              </div>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-white to-amber-200 tracking-wider">
                KHUSBU
              </span>
              <span className="block text-[10px] text-red-300 tracking-widest uppercase font-semibold">
                Luxury Perfumes
              </span>
            </div>
          </div>

          {/* Contact Hotline & Order Button */}
          <div className="flex items-center gap-3">
            <a
              href="tel:01601003420"
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-950/80 border border-red-800/50 text-red-100 hover:text-amber-300 transition-colors text-sm"
            >
              <Phone className="w-4 h-4 text-amber-400 animate-bounce" />
              <div>
                <span className="block text-[10px] text-red-300">যেকোনো প্রয়োজনে কল করুন</span>
                <span className="font-bold text-amber-300 font-mono">01601-003420</span>
              </div>
            </a>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOrderClick}
              className="flex items-center gap-2 bg-gradient-to-r from-red-600 via-red-500 to-amber-500 text-white font-bold px-4 py-2 rounded-full text-sm shadow-lg shadow-red-600/30 hover:shadow-red-500/50 transition-all cursor-pointer border border-red-400/40"
            >
              <ShieldCheck className="w-4 h-4 text-amber-200" />
              <span>অর্ডার করুন</span>
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
};
