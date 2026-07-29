import React from 'react';
import { motion } from 'motion/react';
import { Star, CheckCircle, Heart, ArrowRight, MessageSquare } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/products';

interface TestimonialsProps {
  onOrderClick: () => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onOrderClick }) => {
  return (
    <section className="bg-slate-100 text-slate-900 py-12 md:py-16 px-4">
      <div className="max-w-6xl mx-auto space-y-10 text-center">
        
        {/* Red Rounded Header Banner */}
        <div className="inline-block bg-red-600 text-white font-black text-xl sm:text-2xl md:text-3xl px-8 py-3 rounded-2xl shadow-xl shadow-red-600/30 border border-red-500">
          আমাদের গ্রাহকদের সন্তুষ্ট রিভিউ
        </div>

        {/* Reviews Grid / Chat Screenshots */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {CUSTOMER_REVIEWS.slice(0, 3).map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-white rounded-2xl border border-slate-300 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between"
            >
              {/* Fake Messenger Header */}
              <div className="bg-slate-50 p-3 border-b border-slate-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-8 h-8 rounded-full object-cover border border-slate-300"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="font-bold text-slate-900 block leading-tight">
                      {rev.author}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5">
                      <CheckCircle className="w-2.5 h-2.5" /> Verified Purchase
                    </span>
                  </div>
                </div>
                <span className="text-slate-400 font-mono text-[10px]">{rev.time}</span>
              </div>

              {/* Chat Body & Product Photo */}
              <div className="p-4 space-y-3 bg-slate-50/50 flex-1 flex flex-col justify-between">
                
                {/* Photo of product received */}
                {rev.productPhoto && (
                  <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 h-40">
                    <img
                      src={rev.productPhoto}
                      alt="Product received"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-md text-white text-[10px] px-2 py-0.5 rounded font-mono flex items-center gap-1">
                      <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                      <span>ডেলিভারি ছবি</span>
                    </div>
                  </div>
                )}

                {/* Customer Message bubble */}
                <div className="bg-red-50 border border-red-100 p-3 rounded-2xl text-slate-800 text-xs sm:text-sm font-medium">
                  <p className="text-slate-900 font-semibold">"{rev.message}"</p>
                </div>

                {/* Star rating */}
                <div className="flex items-center gap-1 pt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs text-slate-500 ml-1 font-bold">5.0</span>
                </div>
              </div>

              {/* Chat Footer Reply */}
              {rev.replyText && (
                <div className="bg-slate-100 p-2.5 border-t border-slate-200 text-[11px] text-slate-600 italic flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-red-600 shrink-0" />
                  <span>{rev.replyText}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Subtext */}
        <p className="text-slate-700 font-bold text-base sm:text-lg max-w-2xl mx-auto">
          সহস্রাধিক কাস্টমার আমাদের পারফিউম কোয়ালিটি নিয়ে সন্তুষ্ট! আপনিও অর্ডার করতে পারেন নিশ্চিন্তে।
        </p>

        {/* CTA Button */}
        <div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOrderClick}
            className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-extrabold text-base sm:text-lg px-8 py-3.5 rounded-full shadow-lg shadow-red-700/20 transition-all cursor-pointer"
          >
            <span>অর্ডার করতে চাই</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>

      </div>
    </section>
  );
};
