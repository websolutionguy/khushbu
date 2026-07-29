export interface PerfumeProduct {
  id: string;
  name: string;
  subtitle: string;
  size: string;
  description: string;
  image: string;
  themeColor: string;
  notes: string[];
  tag?: string;
}

export interface PerfumeCombo {
  id: string;
  p1: string; // Product 1 ID
  p2: string; // Product 2 ID
  title: string;
  price: number;
  originalPrice: number;
  image1: string;
  image2: string;
  popular?: boolean;
}

export interface CustomerReview {
  id: string;
  author: string;
  role?: string;
  time: string;
  message: string;
  replyText?: string;
  rating: number;
  verified: boolean;
  avatar?: string;
  productPhoto?: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface OrderFormData {
  selectedComboId: string;
  quantity: number;
  fullName: string;
  phone: string;
  city: 'Inside Dhaka' | 'Outside Dhaka';
  thanaAndAddress: string;
  notes?: string;
}

export interface OrderItem {
  comboId: string;
  title: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface OrderSummary {
  orderId: string;
  items: OrderItem[];
  totalQuantity: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  city: string;
  paymentMethod: string;
  date: string;
}
