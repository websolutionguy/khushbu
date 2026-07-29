import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SignatureCombo } from './components/SignatureCombo';
import { ExclusiveCollection } from './components/ExclusiveCollection';
import { Testimonials } from './components/Testimonials';
import { MiddleBanner } from './components/MiddleBanner';
import { OrderSection } from './components/OrderSection';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import { OrderSummary } from './types';

export default function App() {
  const [completedOrder, setCompletedOrder] = useState<OrderSummary | null>(null);

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSuccessOrder = (summary: OrderSummary) => {
    setCompletedOrder(summary);
  };

  return (
    <div className="min-h-screen bg-[#0b0304] text-slate-100 flex flex-col font-['Hind_Siliguri',sans-serif] selection:bg-red-600 selection:text-white">
      {/* Sticky Header & Navbar */}
      <Navbar onOrderClick={scrollToOrderForm} />

      {/* Main Landing Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onOrderClick={scrollToOrderForm} />

        {/* Signature Perfume Combo (PREMIUM COLLECTION) */}
        <SignatureCombo onOrderClick={scrollToOrderForm} />

        {/* Exclusive Perfume Collection (Dark 4 Bottles Showcase) */}
        <ExclusiveCollection onOrderClick={scrollToOrderForm} />

        {/* Customer Reviews & Satisfaction */}
        <Testimonials onOrderClick={scrollToOrderForm} />

        {/* Middle Offer Promo Banner */}
        <MiddleBanner onOrderClick={scrollToOrderForm} />

        {/* Order Form & Checkout Section */}
        <OrderSection onSuccessOrder={handleSuccessOrder} />

        {/* FAQ Accordion Section */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Buttons */}
      <FloatingControls onOrderClick={scrollToOrderForm} />

      {/* Order Success Popup Modal */}
      <OrderSuccessModal
        summary={completedOrder}
        onClose={() => setCompletedOrder(null)}
      />
    </div>
  );
}
