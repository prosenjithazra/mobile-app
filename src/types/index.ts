export interface LocationItem {
  id: string;
  name: string;
  bengaliName: string;
  zone: string;
  distanceKm: number;
  activeStoresCount: number;
  isPopular?: boolean;
}

export interface Store {
  id: string;
  name: string;
  bengaliName: string;
  rating: number;
  reviewCount: number;
  distanceKm: number;
  deliveryTimeMin: string;
  minOrder: number;
  deliveryFee: number;
  freeDeliveryAbove: number;
  address: string;
  neighbourhood: string;
  bannerUrl: string;
  avatarUrl: string;
  categoryTags: string[];
  isOpen: boolean;
  ownerName: string;
  ownerStory: string;
  phone: string;
  establishedYear: number;
  topTags: string[];
  coordinates?: { x: number; y: number }; // For Local Market Constellation
}

export interface Product {
  id: string;
  storeId: string;
  storeName: string;
  name: string;
  bengaliName: string;
  brand: string;
  weight: string;
  price: number;
  mrp: number;
  discountPercent: number;
  imageUrl: string;
  categoryId: string;
  categoryName: string;
  inStock: boolean;
  stockCount: number;
  isPopular?: boolean;
  isBuyAgain?: boolean;
  description: string;
  unit: string;
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  bengaliName: string;
  iconName: string;
  badge?: string;
  itemCount: number;
  imageUrl: string;
  accentColor: string;
}

export interface Offer {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  discountAmount: string;
  minOrder: number;
  discountType: 'flat' | 'percentage' | 'free_delivery';
  color: string;
  bgGradient: [string, string];
  expiresText: string;
  terms: string;
}

export type OrderStatus =
  | 'placed'
  | 'accepted'
  | 'packing'
  | 'ready'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface TimelineStep {
  step: string;
  bengaliStep: string;
  time: string;
  done: boolean;
  active: boolean;
  desc: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  storeId: string;
  storeName: string;
  storeAvatar: string;
  storePhone: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  neighbourhood: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentMethod: 'cod' | 'upi' | 'card';
  estimatedDeliveryTime: string;
  createdAt: string;
  deliveryPartnerName?: string;
  deliveryPartnerPhone?: string;
  timeline: TimelineStep[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timeAgo: string;
  type: 'order' | 'offer' | 'store' | 'system';
  read: boolean;
  orderId?: string;
  iconName?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface VendorMetrics {
  todaySales: number;
  totalOrdersToday: number;
  pendingOrders: number;
  completedOrders: number;
  averageOrderValue: number;
  storeOpen: boolean;
}
