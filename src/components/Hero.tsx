import React from 'react';
import { motion } from 'motion/react';
import { Flame, Gift, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { HERO_SHOWCASE_IMAGE, PERFUME_PRODUCTS } from '../data/products';

interface HeroProps {
  onOrderClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderClick }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#180306] via-[#2a060a] to-[#0f0204] py-10 md:py-16 px-4 border-b border-red-900/30">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Column: Text & Call to Action */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          
          {/* Flame Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-red-950/90 to-red-900/80 border border-amber-500/40 px-4 py-1.5 rounded-full shadow-lg shadow-red-950/50"
          >
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-bounce" />
            <span className="text-amber-300 font-bold text-xs sm:text-sm tracking-wide">
              সুপার ভাইরাল অফার
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-2"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-normal">
              যেকোনো ২টি পারফিউম <br/>বেছে নিন
            </h1>
            <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200 py-1 drop-shadow-md">
              "মাত্র ৯৯৯ টাকায়!"
            </div>
          </motion.div>

          {/* Special Gift Box Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full max-w-xl bg-gradient-to-r from-red-950/90 via-red-900/60 to-red-950/90 border border-amber-400/40 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-md relative overflow-hidden group"
          >
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-amber-400/10 rounded-full blur-xl group-hover:bg-amber-400/20 transition-all"></div>
            <div className="flex items-start sm:items-center gap-3">
              <div className="p-2.5 bg-amber-400/20 border border-amber-400/40 rounded-xl text-amber-300 shrink-0">
                <Gift className="w-6 h-6 sm:w-7 sm:h-7 animate-pulse" />
              </div>
              <div className="text-left">
                <span className="inline-block text-amber-400 font-bold text-xs sm:text-sm uppercase tracking-wider mb-0.5">
                  🎁 স্পেশাল গিফট:
                </span>
                <p className="text-xs sm:text-sm text-red-100 font-medium leading-relaxed">
                  অর্ডার করলেই পাচ্ছেন আরো <span className="text-amber-300 font-bold underline decoration-amber-400/50">২টি সেম পারফিউম-এর অয়েল ভার্সন</span> সম্পূর্ণ ফ্রিতে!
                </p>
              </div>
            </div>
          </motion.div>

          {/* Main CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full sm:w-auto pt-2"
          >
            <button
              onClick={onOrderClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-red-600 via-red-500 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-extrabold text-lg sm:text-xl px-8 py-4 rounded-full shadow-2xl shadow-red-600/50 hover:shadow-red-500/70 transform hover:-translate-y-0.5 active:translate-y-0 transition-all border-2 border-amber-300/40 cursor-pointer animate-pulse-glow"
            >
              <span>অর্ডার করতে ক্লিক করুন</span>
              <ArrowRight className="w-6 h-6 text-amber-200" />
            </button>
            <p className="text-xs text-red-300/80 mt-2 font-medium flex items-center justify-center lg:justify-start gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
              ক্যাশ অন ডেলিভারি | ১০০% গ্যারান্টিযুক্ত সার্ভিস
            </p>
          </motion.div>
        </div>

        {/* Right Column: Hero Showcase Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 relative flex flex-col items-center"
        >
          {/* Main Perfume Showcase Display */}
          <div className="relative w-full rounded-2xl p-2 bg-gradient-to-b from-amber-500/30 via-red-900/20 to-black/80 border border-amber-400/30 shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-40"></div>
            
            <img
              src={HERO_SHOWCASE_IMAGE}
              alt="Khusbu Perfume Combo Showcase"
              referrerPolicy="no-referrer"
              className="w-full h-auto rounded-xl object-cover transform group-hover:scale-105 transition-transform duration-700"
            />

            {/* Individual Product Label Strip below image */}
            <div className="grid grid-cols-4 gap-1 mt-2 text-center text-[10px] sm:text-xs font-semibold text-red-200 z-20 relative">
              {PERFUME_PRODUCTS.map((prod) => (
                <div key={prod.id} className="bg-black/80 backdrop-blur-md p-1.5 rounded-lg border border-red-900/40 text-amber-300 truncate">
                  {prod.name}
                </div>
              ))}
            </div>
          </div>

          {/* Floating Badge overlay */}
          <div className="absolute -top-3 -right-3 bg-gradient-to-r from-amber-400 to-amber-500 text-red-950 font-black text-xs px-3 py-1.5 rounded-full shadow-lg border border-white/40 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>৩০ মি.লি. ইডিপি</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
