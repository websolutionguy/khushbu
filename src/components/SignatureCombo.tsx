import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Clock, Radio, Award, ArrowRight } from 'lucide-react';
import { FEATURES } from '../data/products';

interface SignatureComboProps {
  onOrderClick: () => void;
}

export const SignatureCombo: React.FC<SignatureComboProps> = ({ onOrderClick }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplets':
        return <Droplets className="w-6 h-6 text-red-600" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-red-600" />;
      case 'Radio':
        return <Radio className="w-6 h-6 text-red-600" />;
      case 'Award':
        return <Award className="w-6 h-6 text-red-600" />;
      default:
        return <Award className="w-6 h-6 text-red-600" />;
    }
  };

  return (
    <section className="bg-slate-50 text-slate-900 py-12 md:py-16 px-4">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        
        {/* Header Badges & Title */}
        <div className="space-y-3">
          <span className="inline-block bg-red-100 text-red-700 font-extrabold text-xs tracking-widest uppercase px-4 py-1.5 rounded-full border border-red-200">
            PREMIUM COLLECTION
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            সিগনেচার <span className="text-red-600">পারফিউম কম্বো</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            আপনার ব্যক্তিত্ব ফুটিয়ে তুলতে একটি আদর্শ চয়েজ
          </p>
        </div>

        {/* 2x2 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 text-left">
          {FEATURES.map((feat, idx) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-start gap-4 group"
            >
              <div className="p-3 bg-red-50 border border-red-100 rounded-xl shrink-0 group-hover:bg-red-600 group-hover:text-white transition-colors">
                {getIcon(feat.iconName)}
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                  {feat.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Button */}
        <div className="pt-4">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOrderClick}
            className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-extrabold text-base sm:text-lg px-8 py-3.5 rounded-full shadow-lg shadow-red-700/20 hover:shadow-red-700/40 transition-all cursor-pointer"
          >
            <span>অর্ডার করতে চাই</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>

      </div>
    </section>
  );
};
