import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ShieldCheck, AlertCircle, Plus, Minus, Lock, Sparkles, MapPin, ShoppingBag, Trash2 } from 'lucide-react';
import { PERFUME_COMBOS } from '../data/products';
import { OrderFormData, OrderSummary, OrderItem } from '../types';

interface OrderSectionProps {
  onSuccessOrder: (summary: OrderSummary) => void;
}

export const OrderSection: React.FC<OrderSectionProps> = ({ onSuccessOrder }) => {
  // Multi-product selection state
  const [selectedComboIds, setSelectedComboIds] = useState<string[]>(['combo-1']);
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'combo-1': 1,
  });

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState<'Inside Dhaka' | 'Outside Dhaka'>('Inside Dhaka');
  const [thanaAddress, setThanaAddress] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Selected Combos List
  const selectedCombos = PERFUME_COMBOS.filter((c) => selectedComboIds.includes(c.id));

  // Toggle Selection
  const toggleComboSelection = (comboId: string) => {
    if (selectedComboIds.includes(comboId)) {
      if (selectedComboIds.length > 1) {
        setSelectedComboIds((prev) => prev.filter((id) => id !== comboId));
      } else {
        setErrors((prev) => ({ ...prev, combo: 'কমপক্ষে ১টি কম্বো সিলেক্ট থাকা আবশ্যক' }));
      }
    } else {
      setSelectedComboIds((prev) => [...prev, comboId]);
      if (!quantities[comboId]) {
        setQuantities((prev) => ({ ...prev, [comboId]: 1 }));
      }
      setErrors((prev) => {
        const newErrs = { ...prev };
        delete newErrs.combo;
        return newErrs;
      });
    }
  };

  const handleQuantityChange = (comboId: string, delta: number) => {
    // If not selected yet, auto-select it when quantity is increased
    if (!selectedComboIds.includes(comboId) && delta > 0) {
      setSelectedComboIds((prev) => [...prev, comboId]);
    }

    setQuantities((prev) => {
      const current = prev[comboId] || 1;
      const next = Math.max(1, current + delta);
      return { ...prev, [comboId]: next };
    });
  };

  // Calculations
  const subtotal = selectedCombos.reduce((sum, combo) => {
    const qty = quantities[combo.id] || 1;
    return sum + combo.price * qty;
  }, 0);

  const totalQuantity = selectedCombos.reduce((sum, combo) => {
    return sum + (quantities[combo.id] || 1);
  }, 0);

  const shippingFee = city === 'Inside Dhaka' ? 70 : 130;
  const totalAmount = subtotal + shippingFee;

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (selectedComboIds.length === 0) {
      errs.combo = 'অনুগ্রহ করে অন্তত ১টি কম্বো সিলেক্ট করুন';
    }
    if (!fullName.trim()) errs.fullName = 'আপনার নাম প্রদান করুন';
    if (!phone.trim()) {
      errs.phone = 'মোবাইল নম্বর প্রদান করুন';
    } else if (!/^(01)[3-9]\d{8}$/.test(phone.trim())) {
      errs.phone = 'সঠিক ১১ ডিজিটের ফোন নম্বর লিখুন (যেমন: 01700000000)';
    }
    if (!thanaAddress.trim()) errs.thanaAddress = 'থানা ও বিস্তারিত ঠিকানা লিখুন';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const orderId = 'KH-' + Math.floor(100000 + Math.random() * 900000);

    const items: OrderItem[] = selectedCombos.map((combo) => {
      const qty = quantities[combo.id] || 1;
      return {
        comboId: combo.id,
        title: combo.title,
        price: combo.price,
        quantity: qty,
        subtotal: combo.price * qty,
      };
    });

    const summary: OrderSummary = {
      orderId,
      items,
      totalQuantity,
      subtotal,
      shippingFee,
      total: totalAmount,
      customerName: fullName,
      customerPhone: phone,
      customerAddress: thanaAddress,
      city,
      paymentMethod: 'Cash on delivery',
      date: new Date().toLocaleDateString('bn-BD', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };

    onSuccessOrder(summary);
  };

  return (
    <section id="order-form" className="bg-slate-50 text-slate-900 py-12 md:py-16 px-4 scroll-mt-20">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Header Banner */}
        <div className="bg-[#120204] text-white p-4 sm:p-5 rounded-2xl shadow-xl border border-red-900/40 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-amber-300 tracking-tight">
            অর্ডার করতে আপনার তথ্য দিয়ে নিচের ফরমটি পুরন করুন
          </h2>
          <p className="text-red-200/90 text-xs sm:text-sm font-medium mt-1">
            (একাধিক কম্বো যুক্ত করে একসাথে অর্ডার করতে পারবেন)
          </p>
        </div>

        {/* Step 1: Select Combos (Multi-Product Selection) */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-red-600 text-white font-bold flex items-center justify-center text-sm">
                ১
              </span>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl">
                  পছন্দের ফ্লেভার কম্বো সিলেক্ট করুন
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  এক বা একাধিক কম্বোতে টিক চিহ্ন দিয়ে পরিমাণ বাড়িয়ে নিন
                </p>
              </div>
            </div>

            <span className="bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1">
              <ShoppingBag className="w-3.5 h-3.5 text-amber-700" />
              <span>সিলেক্টেড: {selectedComboIds.length} টি</span>
            </span>
          </div>

          {errors.combo && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2 font-bold">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errors.combo}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PERFUME_COMBOS.map((combo) => {
              const isSelected = selectedComboIds.includes(combo.id);
              const comboQty = quantities[combo.id] || 1;

              return (
                <div
                  key={combo.id}
                  onClick={() => toggleComboSelection(combo.id)}
                  className={`relative p-3.5 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-red-50/70 border-red-600 shadow-md'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {/* Selected checkmark indicator top-right */}
                  {isSelected && (
                    <div className="absolute -top-2 -right-2 bg-red-600 text-white p-1 rounded-full shadow-md z-10">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div className="flex items-center gap-3 min-w-0">
                    {/* Checkbox */}
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-red-600 border-red-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>

                    {/* Bottle Thumbnails */}
                    <div className="flex items-center -space-x-2 shrink-0">
                      <img
                        src={combo.image1}
                        alt="Perfume 1"
                        className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg object-cover border-2 border-white shadow-sm bg-slate-900"
                        referrerPolicy="no-referrer"
                      />
                      <img
                        src={combo.image2}
                        alt="Perfume 2"
                        className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg object-cover border-2 border-white shadow-sm bg-slate-900"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Combo Title */}
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm truncate">
                        {combo.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-red-600 font-extrabold text-xs sm:text-sm">
                          {combo.price}৳
                        </span>
                        <span className="text-slate-400 line-through text-[11px] font-semibold">
                          {combo.originalPrice}৳
                        </span>
                        {combo.popular && (
                          <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-1.5 py-0.5 rounded border border-amber-200">
                            Popular
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quantity Counter Selector */}
                  <div className="flex items-center gap-1 bg-slate-100 border border-slate-300 rounded-lg p-1 shrink-0 ml-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuantityChange(combo.id, -1);
                      }}
                      className="p-1 text-slate-600 hover:text-slate-900 hover:bg-slate-200 rounded cursor-pointer"
                      title="কমাইন"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-1.5 font-bold font-mono text-xs min-w-[20px] text-center">
                      {comboQty}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuantityChange(combo.id, 1);
                      }}
                      className="p-1 text-slate-600 hover:text-slate-900 hover:bg-slate-200 rounded cursor-pointer"
                      title="বাড়ান"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2 & 3: Form Details and Summary Grid */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Billing & Shipping Details */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-5">
            
            {/* Notice Alert Banner */}
            <div className="bg-sky-50 border border-sky-200 p-3 rounded-xl text-sky-900 text-xs sm:text-sm font-semibold flex items-start gap-2">
              <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <p>
                📌 অর্ডার করার আগে ভালোভাবে নিশ্চিত হয়ে নিন। রিসিভ না করলে অর্ডার করা থেকে বিরত থাকুন।
              </p>
            </div>

            <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
              <span className="w-7 h-7 rounded-full bg-red-600 text-white font-bold flex items-center justify-center text-sm">
                ২
              </span>
              <h3 className="font-extrabold text-slate-900 text-lg">
                Billing & Shipping Details
              </h3>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="আপনার সম্পূর্ণ নাম লিখুন"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm font-medium focus:outline-none transition-colors ${
                    errors.fullName ? 'border-red-500 bg-red-50/50' : 'border-slate-300 focus:border-red-600'
                  }`}
                />
                {errors.fullName && (
                  <span className="text-xs text-red-600 font-medium mt-1 block flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.fullName}
                  </span>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  11 Digit Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="১১ ডিজিটের মোবাইল নম্বর (যেমন: 01700000000)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm font-medium focus:outline-none transition-colors ${
                    errors.phone ? 'border-red-500 bg-red-50/50' : 'border-slate-300 focus:border-red-600'
                  }`}
                />
                {errors.phone && (
                  <span className="text-xs text-red-600 font-medium mt-1 block flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.phone}
                  </span>
                )}
              </div>

              {/* City Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  City <span className="text-red-500">*</span>
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value as 'Inside Dhaka' | 'Outside Dhaka')}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:border-red-600 bg-white"
                >
                  <option value="Inside Dhaka">Inside Dhaka (ঢাকা সিটির ভেতরে - ৳70)</option>
                  <option value="Outside Dhaka">Outside Dhaka (ঢাকা সিটির বাইরে - ৳130)</option>
                </select>
              </div>

              {/* Address */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Thana & Full Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="আপনার থানা ও বিস্তারিত ঠিকানা লিখুন (যেমন: বাসা নং, রোড, থানা, জেলা)"
                  value={thanaAddress}
                  onChange={(e) => setThanaAddress(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm font-medium focus:outline-none transition-colors ${
                    errors.thanaAddress ? 'border-red-500 bg-red-50/50' : 'border-slate-300 focus:border-red-600'
                  }`}
                />
                {errors.thanaAddress && (
                  <span className="text-xs text-red-600 font-medium mt-1 block flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.thanaAddress}
                  </span>
                )}
              </div>

              {/* Shipping Option radio selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                  Shipping Method
                </label>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-800">
                  <span>{city === 'Inside Dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'}</span>
                  <span className="text-red-600 font-extrabold">৳{shippingFee}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & Pay */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="font-extrabold text-slate-900 text-lg">
                  Your Order Summary
                </h3>
                <span className="text-xs bg-red-100 text-red-800 font-bold px-2.5 py-0.5 rounded-full">
                  {totalQuantity} টি পণ্য
                </span>
              </div>

              {/* Order breakdown */}
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between font-bold text-slate-500 uppercase border-b border-slate-100 pb-2 text-[11px]">
                  <span>Product</span>
                  <span>Subtotal</span>
                </div>

                {/* Selected Products List */}
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {selectedCombos.length === 0 ? (
                    <p className="text-red-500 text-xs italic py-2">কোনো পণ্য সিলেক্ট করা হয়নি</p>
                  ) : (
                    selectedCombos.map((combo) => {
                      const qty = quantities[combo.id] || 1;
                      const itemSubtotal = combo.price * qty;

                      return (
                        <div key={combo.id} className="flex justify-between items-center py-1 border-b border-slate-100/70">
                          <div className="pr-2 min-w-0">
                            <span className="font-bold text-slate-900 block truncate text-xs sm:text-sm">
                              {combo.title}
                            </span>
                            <span className="text-slate-500 text-[11px]">
                              {combo.price}৳ x {qty}
                            </span>
                          </div>
                          <span className="font-extrabold text-slate-900 shrink-0 font-mono text-xs sm:text-sm">
                            {itemSubtotal}৳
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="flex justify-between py-1 border-t border-slate-200 pt-2">
                  <span className="text-slate-600 font-medium">Subtotal</span>
                  <span className="font-bold text-slate-800 font-mono">{subtotal}৳</span>
                </div>

                <div className="flex justify-between py-1 border-t border-slate-100">
                  <span className="text-slate-600 font-medium">Shipping Fee</span>
                  <span className="font-bold text-slate-800 font-mono">{shippingFee}৳</span>
                </div>

                <div className="flex justify-between py-2 border-t-2 border-slate-200 text-base sm:text-lg font-black text-slate-900">
                  <span>Total Payable</span>
                  <span className="text-red-600 font-mono">{totalAmount}৳</span>
                </div>
              </div>

              {/* Payment Method Option */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs space-y-1">
                <div className="font-bold text-red-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-red-600" />
                  <span>Cash on delivery</span>
                </div>
                <p className="text-slate-600 font-medium">
                  Pay with cash upon delivery. ডেলিভারি ম্যানের থেকে চেক করে টাকা দিন।
                </p>
              </div>

              {/* Submit CTA Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-red-600 via-red-500 to-amber-500 hover:from-red-700 hover:to-amber-600 text-white font-extrabold text-base sm:text-lg py-3.5 px-4 rounded-xl shadow-xl shadow-red-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer border border-red-400/30"
              >
                <Lock className="w-4 h-4 text-amber-200" />
                <span>অর্ডার প্লেস করুন {totalAmount}৳</span>
              </motion.button>

              <div className="text-center">
                <span className="text-[11px] text-slate-500 font-medium flex items-center justify-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  প্রতি কম্বোর সাথে ২টি সেম পারফিউম-এর অয়েল ভার্সন সম্পূর্ণ ফ্রী
                </span>
              </div>
            </div>
          </div>

        </form>

      </div>
    </section>
  );
};
