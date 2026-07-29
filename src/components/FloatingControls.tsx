import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ChevronUp } from 'lucide-react';

interface FloatingControlsProps {
  onOrderClick: () => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({ onOrderClick }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll to Top Button (Bottom Left) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="fixed bottom-5 left-5 z-40 p-3 bg-red-950/90 hover:bg-red-900 text-amber-300 border border-red-800/60 rounded-full shadow-2xl backdrop-blur-md transition-all cursor-pointer hover:scale-110 active:scale-95"
            aria-label="Scroll to Top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Order Button (Bottom Right) */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOrderClick}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-gradient-to-r from-red-600 via-red-500 to-amber-500 text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-full shadow-2xl shadow-red-600/50 border-2 border-amber-300/40 cursor-pointer animate-bounce"
      >
        <ShoppingBag className="w-4 h-4 text-amber-200" />
        <span>অর্ডার করুন (৯৯৯৳)</span>
      </motion.button>
    </>
  );
};
