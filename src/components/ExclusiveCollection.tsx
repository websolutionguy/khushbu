import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, ShoppingCart } from 'lucide-react';
import { PERFUME_PRODUCTS } from '../data/products';

interface ExclusiveCollectionProps {
  onOrderClick: () => void;
}

export const ExclusiveCollection: React.FC<ExclusiveCollectionProps> = ({ onOrderClick }) => {
  return (
    <section className="bg-[#0b0304] text-white py-14 px-4 border-t border-red-950">
      <div className="max-w-7xl mx-auto space-y-10 text-center">
        
        {/* Section Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-amber-400 font-bold text-xs uppercase tracking-widest bg-red-950/80 px-3 py-1 rounded-full border border-red-800/40">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>4 Iconic Fragrances</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-amber-300 tracking-tight">
            এক্সক্লুসিভ <span className="text-white">পারফিউম কালেকশন</span>
          </h2>
          <p className="text-red-200/80 text-sm sm:text-base">
            বেস্ট সেলিং ৪টি ইউনিক সুবাস
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PERFUME_PRODUCTS.map((prod, idx) => (
            <motion.div
              key={prod.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-gradient-to-b from-[#180407] via-[#120205] to-[#0a0103] border border-red-900/40 hover:border-amber-400/50 rounded-2xl p-4 flex flex-col justify-between shadow-xl hover:shadow-2xl hover:shadow-red-900/30 transition-all group relative"
            >
              {/* Product Badge */}
              {prod.tag && (
                <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-amber-500 to-amber-600 text-red-950 text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-md border border-amber-300/40">
                  {prod.tag}
                </div>
              )}

              {/* Product Image Container */}
              <div className="relative overflow-hidden rounded-xl bg-black/60 mb-4 aspect-square flex items-center justify-center p-2 border border-red-950">
                <img
                  src={prod.image}
                  alt={prod.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                
                {/* Size Badge */}
                <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-md text-amber-300 text-[10px] font-mono px-2 py-0.5 rounded border border-red-900/50">
                  {prod.size}
                </div>
              </div>

              {/* Product Details */}
              <div className="space-y-3 flex-1 flex flex-col justify-between text-left">
                <div>
                  <h3 className="text-xl font-black text-amber-300 group-hover:text-amber-200 transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-red-200/90 font-medium mt-1 leading-relaxed min-h-[40px]">
                    {prod.description}
                  </p>
                </div>

                {/* Fragrance Notes Tags */}
                <div className="pt-2 border-t border-red-900/30">
                  <span className="text-[10px] text-amber-400/80 font-bold uppercase tracking-wider block mb-1">
                    কী নোটস:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {prod.notes.map((note, nIdx) => (
                      <span
                        key={nIdx}
                        className="bg-red-950/60 border border-red-800/40 text-red-200 text-[10px] px-2 py-0.5 rounded-md"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Order Button inside Card */}
                <button
                  onClick={onOrderClick}
                  className="w-full mt-3 bg-red-900/80 hover:bg-red-600 text-amber-200 hover:text-white font-bold text-xs py-2.5 rounded-xl border border-red-700/50 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>কম্বোতে সিলেক্ট করুন</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
