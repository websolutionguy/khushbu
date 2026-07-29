import { PerfumeProduct, PerfumeCombo, CustomerReview, FeatureItem } from '../types';

import vampireImg from '../assets/images/vampire_blood_bottle_1785297718305.jpg';
import diorImg from '../assets/images/dior_sauvage_bottle_1785297728311.jpg';
import hawasImg from '../assets/images/hawas_fire_bottle_1785297740696.jpg';
import missDiorImg from '../assets/images/miss_dior_bottle_1785297754314.jpg';
import showcaseImg from '../assets/images/perfume_combo_showcase_1785297769969.jpg';

export const HERO_SHOWCASE_IMAGE = showcaseImg;

export const PERFUME_PRODUCTS: PerfumeProduct[] = [
  {
    id: 'vampire-blood',
    name: 'Vampire Blood',
    subtitle: 'রহস্যময়, মিষ্টি ও ডার্ক ফ্লেভার',
    size: '30 ml Perfume',
    description: 'রহস্যময়, মিষ্টি ও ডার্ক ফ্লেভারের অনন্য সমন্বয়। এটি অভিজাত্য ও বিশেষ আকর্ষণের প্রতীক।',
    image: vampireImg,
    themeColor: 'from-red-900/80 via-rose-950/60 to-black',
    notes: ['ডার্ক ভ্যানিলা', 'চেরি ব্লসম', 'মাস্ক', 'উডি নোট'],
    tag: 'Best Seller'
  },
  {
    id: 'dior-sauvage',
    name: 'Dior Sauvage',
    subtitle: 'ফ্রেশ স্পাইসি ও স্যামুয়েল সুবাস',
    size: '30 ml Perfume',
    description: 'ফ্রেশ স্পাইসি ও স্যামুয়েল টাইপ ফ্রাগর্যান্স। ডেইলি অফিস বা যেকোনো নাইট পার্টিতে পরার জন্য সেরা পছন্দ।',
    image: diorImg,
    themeColor: 'from-slate-900/80 via-blue-950/60 to-black',
    notes: ['বারগামট', 'আম্ব্রোক্সান', 'সিডার উড', 'পিপার'],
    tag: 'Trending'
  },
  {
    id: 'hawas-fire',
    name: 'Hawas Fire',
    subtitle: 'এক্সোটিক ও ফলমূলের রিফ্রেশিং সুবাস',
    size: '30 ml Perfume',
    description: 'এক্সোটিক ও ফলমূলের সুবাস। প্রচণ্ড গরমের মধ্যেও সারাদিন লং লাস্টিং অনুভূতি বজায় রাখে।',
    image: hawasImg,
    themeColor: 'from-amber-900/80 via-orange-950/60 to-black',
    notes: ['আফেল', 'লেমন', 'আম্বারগ্রিস', 'ক্যানামন'],
    tag: 'Summer Special'
  },
  {
    id: 'miss-dior',
    name: 'Miss Dior',
    subtitle: 'ফ্লোরাল ও সতেজ রোমান্টিক সুবাস',
    size: '30 ml Perfume',
    description: 'ফ্লোরাল ও সতেজ অনুভূতি। পারফেক্ট ব্লেন্ড যা নারীদের অত্যন্ত পছন্দের ও আকর্ষণীয় সুবাস।',
    image: missDiorImg,
    themeColor: 'from-pink-900/80 via-rose-950/60 to-black',
    notes: ['গ্রাসি রোজ', 'পিয়োনি', 'আইরিশ', 'স্যান্ডালউড'],
    tag: 'Ladies Favorite'
  }
];

export const PERFUME_COMBOS: PerfumeCombo[] = [
  {
    id: 'combo-1',
    p1: 'vampire-blood',
    p2: 'dior-sauvage',
    title: 'Vampire Blood + Dior Sauvage',
    price: 999,
    originalPrice: 1999,
    image1: vampireImg,
    image2: diorImg,
    popular: true
  },
  {
    id: 'combo-2',
    p1: 'vampire-blood',
    p2: 'hawas-fire',
    title: 'Vampire Blood + Hawas Fire',
    price: 999,
    originalPrice: 1999,
    image1: vampireImg,
    image2: hawasImg,
    popular: true
  },
  {
    id: 'combo-3',
    p1: 'vampire-blood',
    p2: 'miss-dior',
    title: 'Vampire Blood + Miss Dior',
    price: 999,
    originalPrice: 1999,
    image1: vampireImg,
    image2: missDiorImg
  },
  {
    id: 'combo-4',
    p1: 'dior-sauvage',
    p2: 'hawas-fire',
    title: 'Dior Sauvage + Hawas Fire',
    price: 999,
    originalPrice: 1999,
    image1: diorImg,
    image2: hawasImg
  },
  {
    id: 'combo-5',
    p1: 'dior-sauvage',
    p2: 'miss-dior',
    title: 'Dior Sauvage + Miss Dior',
    price: 999,
    originalPrice: 1999,
    image1: diorImg,
    image2: missDiorImg
  },
  {
    id: 'combo-6',
    p1: 'dior-sauvage',
    p2: 'vampire-blood',
    title: 'Dior Sauvage + Vampire Blood',
    price: 999,
    originalPrice: 1999,
    image1: diorImg,
    image2: vampireImg
  },
  {
    id: 'combo-7',
    p1: 'hawas-fire',
    p2: 'miss-dior',
    title: 'Hawas Fire + Miss Dior',
    price: 999,
    originalPrice: 1999,
    image1: hawasImg,
    image2: missDiorImg
  },
  {
    id: 'combo-8',
    p1: 'hawas-fire',
    p2: 'dior-sauvage',
    title: 'Hawas Fire + Dior Sauvage',
    price: 999,
    originalPrice: 1999,
    image1: hawasImg,
    image2: diorImg
  },
  {
    id: 'combo-9',
    p1: 'hawas-fire',
    p2: 'vampire-blood',
    title: 'Hawas Fire + Vampire Blood',
    price: 999,
    originalPrice: 1999,
    image1: hawasImg,
    image2: vampireImg
  }
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'feat-1',
    title: 'EDP ৫০ মি.লি. কম্বো',
    description: '৩০+৩০ মি.লি. কনসেন্ট্রেটেড পারফিউম। গাঢ় সুবাসের জন্য পারফেক্ট।',
    iconName: 'Droplets'
  },
  {
    id: 'feat-2',
    title: 'দীর্ঘস্থায়ী লাস্টিং',
    description: 'প্রিমিয়াম ৬-৭ ঘণ্টা সুবাস স্থায়ী হবে, যা আপনাকে রাখবে সতেজ।',
    iconName: 'Clock'
  },
  {
    id: 'feat-3',
    title: 'হেভি প্রজেকশন',
    description: 'কমপক্ষে ৩ ফিট পর্যন্ত সুবাস ছড়াবে। আপনার উপস্থিতি জানান দেবে।',
    iconName: 'Radio'
  },
  {
    id: 'feat-4',
    title: '১০০% কোয়ালিটি',
    description: '৯৮% পজিটিভ কাস্টমার রিভিউ ও প্রিমিয়াম কোয়ালিটি গ্যারান্টি।',
    iconName: 'Award'
  }
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'AH Maruf',
    role: 'Verified Buyer',
    time: '1:12 PM',
    message: 'Onk onk donnobad vaiya ❤️',
    replyText: 'ধন্যবাদ মারুফ ভাই! আপনার পছন্দ করার জন্য কৃতজ্ঞতা।',
    rating: 5,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
    productPhoto: vampireImg
  },
  {
    id: 'rev-2',
    author: 'IB Sujon Khan',
    role: 'Verified Buyer',
    time: '1:18 PM',
    message: 'Bhai sheraaa Products. Tnq Bhiaya ai Price a atto sundor Products deyar jonno',
    replyText: 'অনেক ধন্যবাদ ভাইয়া, আপনার সন্তুষ্টিই আমাদের সার্থকতা।',
    rating: 5,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80',
    productPhoto: hawasImg
  },
  {
    id: 'rev-3',
    author: 'MD King Khan',
    role: 'Verified Buyer',
    time: '2:45 PM',
    message: 'অসাধারন ভাই, হাতে পেলাম! স্মেলটা অনেক প্রিমিয়াম আর লাস্টিংও দারুণ!',
    replyText: 'ধন্যবাদ কিং ভাই! সাথে ফ্রি ২টা অয়েল উপহারটাও ইনজয় করুন।',
    rating: 5,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    productPhoto: diorImg
  },
  {
    id: 'rev-4',
    author: 'Tanvir Ahmed',
    role: 'Verified Buyer',
    time: '4:20 PM',
    message: 'ঢাকা সিটিতে ১ দিনে ডেলিভারি পেলাম। প্যাকেজিং ও বোতলের লুক অসাধারণ।',
    replyText: 'দ্রুত সার্ভিস দেওয়ার চেষ্টা করি সবসময়। ধন্যবাদ তানভীর ভাই!',
    rating: 5,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    productPhoto: missDiorImg
  }
];

export const FAQS = [
  {
    q: 'পারফিউমগুলোর স্থায়িত্ব কতক্ষণ থাকে?',
    a: 'আমাদের প্রতিটি কনসেন্ট্রেটেড ইডিপি (EDP) পারফিউমের সুবাস কাপড়ে ৬ থেকে ৮ ঘণ্টা এবং চামড়ায় ৫ থেকে ৬ ঘণ্টা স্থায়ী থাকে।'
  },
  {
    q: 'অর্ডার করার পর কতদিনের মধ্যে ডেলিভারি পাবো?',
    a: 'ঢাকা সিটির ভেতরে মাত্র ২৪-৪৮ ঘণ্টার মধ্যে এবং ঢাকা সিটির বাইরে ২-৩ দিনের মধ্যে হোম ডেলিভারি প্রদান করা হয়।'
  },
  {
    q: 'ফ্রি ২টা অয়েল ভার্সন কিভাবে পাবো?',
    a: 'আপনি যেকোনো ২টি পারফিউম কম্বো অর্ডার করলেই আপনার পছন্দের ওই দুটি পারফিউমের অয়েল ভার্সন (Attar Perfume Oil) সম্পূর্ণ ফ্রিতে একই প্যাকেটে পেয়ে যাবেন।'
  },
  {
    q: 'পণ্য হাতে পেয়ে টাকা দেওয়া যাবে কি?',
    a: 'হ্যাঁ, সম্পূর্ণ ক্যাশ অন ডেলিভারি (Cash on Delivery) সুবিধা রয়েছে। পণ্য হাতে পেয়ে ভালো করে দেখে চেক করে ডেলিভারি ম্যানের কাছে মূল্য পরিশোধ করবেন।'
  }
];
