import React from 'react';
import { Gift, ArrowRight } from 'lucide-react';

interface MiddleBannerProps {
  onOrderClick: () => void;
}

export const MiddleBanner: React.FC<MiddleBannerProps> = ({ onOrderClick }) => {
  return (
    <section className="bg-gradient-to-r from-red-950 via-red-800 to-red-950 text-white py-5 px-4 border-y-2 border-amber-400/50 shadow-xl">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        
        {/* Banner Text */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-400 text-red-950 rounded-full font-bold shrink-0 animate-bounce">
            <Gift className="w-6 h-6" />
          </div>
          <p className="text-sm sm:text-base md:text-lg font-bold text-amber-200">
            যেকোনো দুটি পারফিউম কম্বো অর্ডার করলেই পাচ্ছেন আরো{' '}
            <span className="text-white underline decoration-amber-400 font-extrabold">
              ২টি সেম পারফিউম -এর অয়েল ভার্সন
            </span>{' '}
            <span className="bg-amber-400 text-red-950 px-2 py-0.5 rounded text-xs sm:text-sm font-black ml-1">
              সম্পূর্ণ ফ্রিতে!
            </span>
          </p>
        </div>

        {/* CTA Button */}
        <button
          onClick={onOrderClick}
          className="bg-white hover:bg-amber-100 text-red-950 font-black px-6 py-2.5 rounded-full text-sm sm:text-base shadow-lg transition-all flex items-center gap-2 cursor-pointer shrink-0 transform hover:scale-105 active:scale-95"
        >
          <span>অর্ডার করুন</span>
          <ArrowRight className="w-4 h-4 text-red-700" />
        </button>

      </div>
    </section>
  );
};
