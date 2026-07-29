import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Phone, MessageSquare, X, PackageCheck, Sparkles, MapPin } from 'lucide-react';
import { OrderSummary } from '../types';

interface OrderSuccessModalProps {
  summary: OrderSummary | null;
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ summary, onClose }) => {
  if (!summary) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        
        {/* Backdrop Click */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        ></motion.div>

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-[#120205] text-white rounded-3xl border border-red-800/60 shadow-2xl p-6 sm:p-8 z-10 overflow-hidden"
        >
          {/* Glowing Ambient Background */}
          <div className="absolute -top-20 -left-20 w-40 h-40 bg-amber-500/20 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-red-600/30 rounded-full blur-2xl pointer-events-none"></div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-red-300 hover:text-white bg-red-950/80 hover:bg-red-900 border border-red-800/50 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Icon & Congratulations Header */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-gradient-to-tr from-amber-400 to-red-500 rounded-full p-1 mx-auto shadow-lg shadow-red-600/40 animate-pulse">
              <div className="w-full h-full bg-[#120205] rounded-full flex items-center justify-center border border-amber-300/40">
                <CheckCircle2 className="w-9 h-9 text-amber-400" />
              </div>
            </div>

            <div>
              <span className="text-amber-400 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                অর্ডার সফল হয়েছে!
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                ধন্যবাদ, {summary.customerName}!
              </h3>
              <p className="text-xs sm:text-sm text-red-200/90 font-medium mt-1">
                আপনার অর্ডারটি সফলভাবে গৃহীত হয়েছে। খুব শীঘ্রই আমাদের প্রতিনিধি আপনাকে ফোন দিয়ে নিশ্চিত করবেন।
              </p>
            </div>
          </div>

          {/* Receipt Breakdown Card */}
          <div className="mt-6 bg-red-950/40 border border-red-900/50 rounded-2xl p-4 text-xs space-y-2.5">
            <div className="flex justify-between items-center border-b border-red-900/40 pb-2">
              <span className="text-red-300 font-medium">অর্ডার আইডি:</span>
              <span className="font-mono font-bold text-amber-300">{summary.orderId}</span>
            </div>

            <div className="space-y-1.5 py-1">
              <span className="text-red-200 font-semibold block">অর্ডারকৃত পণ্যসমূহ:</span>
              {summary.items.map((item, i) => (
                <div key={i} className="flex justify-between items-center text-xs pl-2 border-l-2 border-amber-500/40 py-0.5">
                  <span className="font-bold text-white max-w-[200px] truncate">{item.title} (x{item.quantity})</span>
                  <span className="font-mono text-amber-200">{item.subtotal}৳</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-1 border-t border-red-900/40">
              <span className="text-red-200">মোবাইল:</span>
              <span className="font-mono font-medium text-white">{summary.customerPhone}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-red-200">ডেলিভারি এলাকা:</span>
              <span className="font-medium text-white">{summary.city} (৳{summary.shippingFee})</span>
            </div>

            <div className="flex justify-between items-center border-t border-red-900/40 pt-2 text-sm font-black text-amber-300">
              <span>সর্বমোট পরিশোধযোগ্য:</span>
              <span className="font-mono text-base">{summary.total}৳</span>
            </div>
          </div>

          {/* Free Gift Notification Pill */}
          <div className="mt-4 p-3 bg-amber-400/10 border border-amber-400/30 rounded-xl text-xs text-amber-300 font-semibold flex items-center gap-2">
            <PackageCheck className="w-5 h-5 text-amber-400 shrink-0" />
            <span>
              আপনার প্রতি কম্বোর সাথে ২টি সেম পারফিউম-এর অয়েল ভার্সন ফ্রিতে প্যাক করা হচ্ছে! 🎁
            </span>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <a
              href={`https://wa.me/8801601003420?text=${encodeURIComponent(
                `হ্যালো KHUSBU, আমি একটি অর্ডার করেছি। আমার অর্ডার আইডি: ${summary.orderId}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm py-2.5 rounded-xl transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>হোয়াটসঅ্যাপ মেসেজ</span>
            </a>

            <a
              href="tel:01601003420"
              className="flex items-center justify-center gap-1.5 bg-red-800 hover:bg-red-700 text-white font-bold text-xs sm:text-sm py-2.5 rounded-xl transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>কল করুন</span>
            </a>
          </div>

          {/* Dismiss button */}
          <button
            onClick={onClose}
            className="w-full mt-3 bg-slate-900 hover:bg-slate-800 text-red-200 font-semibold text-xs py-2 rounded-xl transition-colors cursor-pointer"
          >
            বন্ধ করুন
          </button>

        </motion.div>

      </div>
    </AnimatePresence>
  );
};
