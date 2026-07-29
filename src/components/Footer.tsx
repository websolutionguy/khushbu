import React from 'react';
import { Phone, ShieldCheck, Truck, RefreshCw, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#070102] text-red-200/80 border-t border-red-950 py-10 px-4 text-xs">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Guarantees row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-red-950 pb-8 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3 p-3 bg-red-950/30 rounded-xl border border-red-900/30">
            <Truck className="w-6 h-6 text-amber-400 shrink-0" />
            <div>
              <h4 className="font-bold text-amber-300 text-sm">দ্রুত ডেলিভারি</h4>
              <p className="text-[11px] text-red-300">২৪-৪৮ ঘণ্টার মধ্যে হোম ডেলিভারি</p>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3 p-3 bg-red-950/30 rounded-xl border border-red-900/30">
            <ShieldCheck className="w-6 h-6 text-amber-400 shrink-0" />
            <div>
              <h4 className="font-bold text-amber-300 text-sm">ক্যাশ অন ডেলিভারি</h4>
              <p className="text-[11px] text-red-300">পণ্য দেখে মূল্য পরিশোধ করুন</p>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3 p-3 bg-red-950/30 rounded-xl border border-red-900/30">
            <RefreshCw className="w-6 h-6 text-amber-400 shrink-0" />
            <div>
              <h4 className="font-bold text-amber-300 text-sm">১০০% অরিজিনাল</h4>
              <p className="text-[11px] text-red-300">প্রিমিয়াম কোয়ালিটি নিশ্চিত</p>
            </div>
          </div>
        </div>

        {/* Brand & Hotline */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 via-red-600 to-amber-300 p-0.5 shadow-lg">
              <div className="w-full h-full bg-[#120204] rounded-full flex items-center justify-center border border-amber-400/30">
                <span className="text-amber-400 font-extrabold text-lg">KH</span>
              </div>
            </div>
            <div>
              <span className="text-2xl font-black text-amber-300 tracking-wider">
                KHUSBU
              </span>
              <span className="block text-[10px] text-red-300 uppercase tracking-widest font-semibold">
                Luxury Perfumes
              </span>
            </div>
          </div>

          {/* Hotline Box */}
          <a
            href="tel:01601003420"
            className="flex items-center gap-3 bg-red-950/90 border border-red-800/60 hover:border-amber-400/50 px-5 py-2.5 rounded-2xl transition-all shadow-lg group"
          >
            <div className="p-2 bg-amber-400 text-red-950 rounded-full group-hover:scale-110 transition-transform">
              <Phone className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-[10px] text-red-300">যেকোনো প্রয়োজনে কল করুন</span>
              <span className="text-base sm:text-lg font-black text-amber-300 font-mono tracking-wider">
                01601-003420
              </span>
            </div>
          </a>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-4 border-t border-red-950/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-red-400">
          <p>© {new Date().getFullYear()} KHUSBU Perfumes. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for Perfume Lovers in Bangladesh
          </p>
        </div>

      </div>
    </footer>
  );
};
